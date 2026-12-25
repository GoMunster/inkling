# Electron desktop app security, 2025–2026

Research notes. Note on access: electronjs.org and nvd.nist.gov could not be reached from this session (blocked by its network settings). The Electron checklist was read from its source on GitHub (raw docs/tutorial/security.md, main branch), and the advisories were read from the GitHub security advisory pages. Those are primary sources.

Inkling's desktop app as it stands (read from `desktop/package.json` and `desktop/main.js` on 2026-12-25), for the report writer to compare against:
- `electron ^44.9.0`, `electron-builder ^26.15.3`, `electron-updater ^6.8.9`. Updates use the GitHub provider (`GoMunster/inkling`).
- The main window sets `contextIsolation: true`, `sandbox: true` and `nodeIntegration: false`. It uses a preload. `setWindowOpenHandler` denies new windows and sends `https?:` URLs to `shell.openExternal`. `will-navigate` blocks any URL other than the current one.
- The page loads over `file://` (`win.loadFile(app/index.html)`), with a CSP in a meta tag added by `scripts/prepare.js`.
- The custom scheme `inkpic` is registered as privileged with `{standard, secure, supportFetchAPI}` and without `corsEnabled`. It is served with `protocol.handle`, which calls `net.fetch(pathToFileURL(picFile(id, name)))`. `picFile` checks the file name against `PIC_RE = /^[a-z0-9][a-z0-9_.-]{0,80}$/i`, and `projDir` checks the id against `ID_RE`. Linked (shared) projects map an id to any folder.
- PDF export writes the HTML to a temp file and loads it in a hidden `BrowserWindow({show:false, webPreferences:{javascript:false, sandbox:true}})` through `loadFile`, then calls `printToPDF`.
- No fuses are flipped (no `@electron/fuses` and no `electronFuses` config). No `setPermissionRequestHandler` or `setPermissionCheckHandler` was found. No app-wide `app.on('web-contents-created')` guard was found.

## 1. Electron/Chromium CVEs and attack classes reported in 2025–2026

### Takeaway
Electron published a large number of advisories in 2026 (at least 8 pages on GitHub). They are concentrated in a few classes:
- Custom protocol and CORS bypasses (`supportFetchAPI` without `corsEnabled`, `registerSource`, file/http handlers).
- Popups and sandbox inheritance (windows opened from links or sandboxed frames losing restrictions).
- Permission requests attributed to the wrong origin (openExternal, HID/USB, pointer lock).
- ASAR integrity bypasses (CVE-2025-55305, plus a new macOS one in Nov 2026).
- A critical `Buffer` heap overflow.

Chromium kept shipping in-the-wild zero-days in 2026, mostly in V8, so the bundled Chromium has to stay current.

### Cited Findings
- **CVE-2025-55305 / GHSA-vmqv-hx8q-j7mg (ASAR integrity bypass, Moderate, CVSS 6.1):**
  - An attacker who can write to the app's `resources` folder (Windows) can modify app resources. It "can only be exploited if your app is launched from a filesystem the attacker has write access too."
  - Only apps with both the `embeddedAsarIntegrityValidation` and `onlyLoadAppFromAsar` fuses are affected.
  - Patched in 35.7.5, 36.8.1, 37.3.1 and 38.0.0-beta.6. "There are no app side workarounds."
  - Source: [GHSA-vmqv-hx8q-j7mg](https://github.com/electron/electron/security/advisories/GHSA-vmqv-hx8q-j7mg)
- CVE-2025-55305 was published by NVD on 4 Sep 2025. Feedly reports in-the-wild attacks citing CyberInsider, which is unconfirmed by a vendor source. — [Feedly](https://feedly.com/cve/CVE-2025-55305); [Red Hat bug 2393398](https://bugzilla.redhat.com/show_bug.cgi?id=2393398)
- An earlier ASAR integrity bypass, CVE-2024-46992, was tracked by Red Hat as high severity. — [Red Hat bug 2375696](https://bugzilla.redhat.com/show_bug.cgi?id=2375696)
- **CVE-2026-70604 / GHSA-v3j7-r9gq-3gjw (High, CVSS 7.4, CWE-942):**
  - A custom scheme registered with `supportFetchAPI: true` but without `corsEnabled: true` skipped CORS. A remote-origin page could `fetch()`/XHR the scheme and read the full body.
  - Patched in 42.0.0, 41.4.0, 40.9.3 and 39.8.10.
  - Exposure needs untrusted content loaded in the same session.
  - Workaround: don't load untrusted content in sessions that can reach the scheme. Setting `corsEnabled: true` is explicitly not a fix.
  - Source: [GHSA-v3j7-r9gq-3gjw](https://github.com/electron/electron/security/advisories/GHSA-v3j7-r9gq-3gjw)
- **CVE-2026-155278 / GHSA-5q23-9fhh-mfv4 (High, CVSS 7.4):** `protocol.registerSource` on a `supportFetchAPI` scheme without `corsEnabled` allowed cross-origin reads. Affected 44.6.0 to before 44.10.0 and 45.0.0-alpha.14 to before 45.1.0. Patched in 44.10.0 and 45.1.0. — [GHSA-5q23-9fhh-mfv4](https://github.com/electron/electron/security/advisories/GHSA-5q23-9fhh-mfv4)
- **CVE-2026-70605 / GHSA-v64r-4m7r-3mvq ("HTTP redirect followed into local file loader", Moderate, CVSS 5.9, CWE-918):**
  - `net.fetch()`/`net.request()` let a remote server redirect a request to a local resource, which can disclose local files if the body is returned.
  - Patched in 39.8.8, 40.9.0, 41.2.1 and 42.0.0-beta.3.
  - Workaround: `redirect: 'error'` or `'manual'` for untrusted URLs.
  - Source: [GHSA-v64r-4m7r-3mvq](https://github.com/electron/electron/security/advisories/GHSA-v64r-4m7r-3mvq)
- CVE-2026-34775 affects Electron 40.0.0 up to (not including) 40.8.4, per NVD as shown in a search snippet. The full description could not be fetched. — [NVD (snippet only)](https://nvd.nist.gov/vuln/detail/cve-2026-34775)
- **Other 2026 Electron advisories (GitHub list pages; titles, GHSA ids, severity and dates only):**
  - Critical:
    - "Buffer performs incorrect byte length calculations resulting in heap buffer under/overflow" (GHSA-q6m5-f73j-m9mc, 3 Jun 2026).
  - High:
    - "Windows opened from a sandboxed top-level document do not inherit its sandbox restrictions" (GHSA-gr2m-v5gq-v685).
    - "<webview> can enable Node.js integration in Web Workers despite embedder restrictions" (GHSA-9qh4-3jw8-366w).
    - "File and HTTP protocol handlers allow cross-origin reads without corsEnabled" (GHSA-j84w-jfhq-vhvj).
    - "Electron drops inherited HTML sandbox restrictions for popups opened through OpenURLFromTab" (GHSA-hq2x-r82h-9wj4).
    - "Sandboxed preload code cache can be poisoned by a compromised renderer" (GHSA-qmv3-fv6v-rmhq).
    - "Sandboxed iframe can bypass the allow-popups restriction via the OpenURL navigation path" (GHSA-9f4c-93c8-jc8g).
    - "Mitigation for compromised eMudhra intermediate certificates" (GHSA-jr5w-w6x2-84p9, 22 Oct 2026).
  - Moderate:
    - "ASAR integrity validation can be bypassed on macOS" (GHSA-296p-m29w-w257, 30 Nov 2026).
    - "setCertificateVerifyProc is not consulted for some concurrent connections" (GHSA-9qg3-w338-qgj3).
    - "Windows opened from links do not inherit the opener's session or webPreferences" (GHSA-9vrx-2w5f-5mw4).
    - "openExternal permission requests can be attributed to the wrong origin" (GHSA-997q-gvvc-jwmx).
    - "HID and USB permission checks can be attributed to the wrong origin" (GHSA-fw47-9c62-h3vw).
    - "Pointer lock permission requests can be attributed to the wrong frame" (GHSA-x562-297c-g43g).
    - "Parent process code-sign check is spoofable" (GHSA-jm7p-cc5g-qwxx).
    - "DevTools embedder handler executes arbitrary files via shell open" (GHSA-f2r8-jv7c-xqmp).
    - "Sandboxed iframes can launch external protocol handlers" (GHSA-p2rr-rvmm-c5fp).
    - "contextBridge object copy incorrectly honours setters on prototype" (GHSA-ff2p-hmqr-hxm4).
    - "window.open features string controls some window options considered privileged" (GHSA-v93f-fgjr-hjrj).
    - "ProtocolResponse.url reuses the default session cache instead of the registering session" (GHSA-r4w5-6pfg-jxp5).
  - Low: GPU-supplied frame geometry trusted by offscreen rendering (GHSA-3qxv-5xgr-q7w9, GHSA-h3v5-h239-pg29, GHSA-pfmc-3mgc-p6fp) and others.
  - Sources: [advisories p1](https://github.com/electron/electron/security/advisories), [p2](https://github.com/electron/electron/security/advisories?page=2), [p3](https://github.com/electron/electron/security/advisories?page=3)
- **Chromium in-the-wild zero-days in 2026:**
  - V8: CVE-2026-3910 (March), CVE-2026-11645 (June, OOB read/write, code execution in the sandbox from a crafted page), CVE-2026-85046 (September, type confusion) and CVE-2026-87491 (September, OOB write).
  - Other components: CVE-2026-2441, CVE-2026-3909 and CVE-2026-5281 (Dawn/WebGPU).
  - BleepingComputer counted eight by late 2026. Sources disagree on the exact counts.
  - Sources: [Help Net Security](https://helpnetsecurity.com/2026/06/09/google-chrome-zero-day-cve-2026-11645), [Help Net Security](https://www.helpnetsecurity.com/2026-09-09/google-chrome-cve-2026-87491-zero-day-flaw/), [The Register](https://www.theregister.com/2026/03/13/google_zeroday_chrome_update/), [BleepingComputer](https://www.bleepingcomputer.com/news/security/google-patches-eighth-chrome-zero-day-exploited-in-attacks-this-year/amp/)

### Inferences
- Inkling's `inkpic` scheme is the configuration CVE-2026-70604 describes: `supportFetchAPI: true` without `corsEnabled`. Electron 44.x is past the fix (42.0.0), and Inkling loads no untrusted remote origins, so the practical risk is low. It does show that the pictures scheme should be treated as readable by any content in the session.
- GHSA-5q23 affects 44.6.0–44.9.x. Inkling's range `^44.9.0` could resolve to an unpatched 44.9.x, but the issue only matters for `protocol.registerSource`, which Inkling does not use. Even so, raising the floor to `^44.10.0` (or the newest 44.x/45.x) closes it and the other 2026 fixes.
- Inkling flips no fuses, so CVE-2025-55305 does not apply. The flip side is that Inkling has no ASAR integrity protection at all.
- The many popup and sandbox-inheritance advisories favour Inkling's current design, which denies every new window. The hidden PDF window should get the same deny handlers.

### Gaps
- The CVE ids and fixed versions of most 2026 GHSAs were not fetched (only their titles). Pages 4–8 of the advisory list were not read.
- I could not fetch NVD (blocked), so the details of CVE-2026-34775 come from a snippet only.
- I did not check which Electron versions are currently supported (electronjs.org blocked).

## 2. Electron's current security checklist and recent changes

### Takeaway
The checklist (20 items) is unchanged in shape:
- Defaults (contextIsolation, sandbox, no nodeIntegration).
- Permission handlers ("Electron will automatically approve all permission requests" otherwise).
- CSP, navigation and window-open limits, `shell.openExternal` caution, IPC sender validation, avoiding `file://` in favour of `protocol.handle`, fuses, and not exposing raw IPC.

The fuses doc recommends disabling `runAsNode`, `nodeOptions`, `nodeCliInspect` and `grantFileProtocolExtraPrivileges`, and enabling `cookieEncryption`, `embeddedAsarIntegrityValidation` and `onlyLoadAppFromAsar`.

### Cited Findings
Checklist items (all from [security.md](https://raw.githubusercontent.com/electron/electron/main/docs/tutorial/security.md)):
- **#2–4: Node integration, context isolation, sandbox.** No `nodeIntegration` for remote content (the default since 5.0.0). `contextIsolation` is the default since 12.0.0. The sandbox is the default since 20.0.0: "You should enable the sandbox in all renderers." `nodeIntegration: true` or `contextIsolation: false` disables the sandbox for that renderer.
- **#5: Permission handler.** Use `ses.setPermissionRequestHandler((webContents, permission, callback) => …)`, because by default "Electron will automatically approve all permission requests".
- **#6: `webSecurity`.** Do not disable it.
- **#7: CSP.**
  - Set a restrictive CSP, e.g. `script-src 'self'`, through `session.defaultSession.webRequest.onHeadersReceived`. That method can't be used for `file://`, so fall back to a `<meta http-equiv="Content-Security-Policy">` tag.
- **#8–10: Unsafe options.** No `allowRunningInsecureContent`, `experimentalFeatures` or `enableBlinkFeatures`.
- **#11–12: `<webview>`.** No `allowpopups`. Validate in `will-attach-webview` by deleting `webPreferences.preload`, forcing `nodeIntegration = false` and checking `params.src`.
- **#13: Navigation.** Use `will-navigate` + `event.preventDefault()`, and compare `new URL(url).origin` rather than a string prefix: "Simple prefix checks can be bypassed by look-alike domains."
- **#14: New windows.**
  - Use `contents.setWindowOpenHandler(({url}) => { if (isSafeForExternalOpen(url)) setImmediate(() => shell.openExternal(url)); return {action:'deny'} })`.
  - Register it for all contents via `app.on('web-contents-created', …)`.
- **#15: `shell.openExternal`.** "When openExternal is used with untrusted content, it can be leveraged to execute arbitrary commands."
- **#16: Updates.** Use a current Electron, updated "as quickly as possible" after each new major.
- **#17: IPC senders.** "You should be validating the `sender` of **all** IPC messages by default." Check `event.senderFrame` (its URL/origin) in each `ipcMain.handle`.
- **#18: Avoid `file://`.** "Pages running on `file://` have unilateral access to every file on your machine." Serve the app through a custom protocol with `protocol.handle` instead.
- **#19: Fuses.** Disable unneeded fuses such as `runAsNode` and `nodeCliInspect` with `@electron/fuses`.
- **#20: Raw IPC.** Don't expose raw `ipcRenderer`/`ipcRenderer.on` through `contextBridge`. Wrap callbacks so the event object isn't passed to the page.

Fuses (all from [fuses.md](https://raw.githubusercontent.com/electron/electron/main/docs/tutorial/fuses.md)):

| Fuse | Default | Recommendation |
|---|---|---|
| `runAsNode` | enabled | disable (use Utility Processes instead of `child_process.fork`) |
| `cookieEncryption` | disabled | enable; this is one-way |
| `nodeOptions` (`NODE_OPTIONS`/`NODE_EXTRA_CA_CERTS`) | enabled | disable |
| `nodeCliInspect` | enabled | disable; blocks `--inspect` and SIGUSR1 |
| `embeddedAsarIntegrityValidation` | disabled | enable (macOS/Windows) |
| `onlyLoadAppFromAsar` | disabled | enable with integrity validation |
| `grantFileProtocolExtraPrivileges` | enabled | disable "if you don't serve pages from `file://`" |
| `loadBrowserProcessSpecificV8Snapshot` | — | optional |
| `wasmTrapHandlers` | — | leave as is |

- Fuses are flipped with `flipFuses(require('electron'), { version: FuseVersion.V1, [FuseV1Options.RunAsNode]: false, … })` before code signing, and checked with `npx @electron/fuses read --app <path>`. Electron Forge has `@electron-forge/plugin-fuses`. — [fuses.md](https://raw.githubusercontent.com/electron/electron/main/docs/tutorial/fuses.md)

### Inferences
- **Inkling meets:** #2–4, #6, #13 (blocks all navigation), #14 (denies all windows), #7 (meta CSP; the prepare script throws if it is missing), and #20 provided the preload exposes only the fixed `DESK` list (not verified here).
- **Inkling misses or is unverified on:**
  - #5: no permission handler, so Electron's default approves everything.
  - #17: IPC sender validation was not seen in this quick scan. It needs checking in main.js.
  - #18: the app loads from `file://`.
  - #19: no fuses.
  - The `web-contents-created` global guards, which would also cover the hidden PDF window.
- `shell.openExternal` is called with any `^https?:` URL from page links. That is acceptable under #15 because the scheme is restricted. Parsing with `new URL()` and checking `protocol` is more robust than a regex on the raw string.
- Because Inkling loads from `file://`, disabling `grantFileProtocolExtraPrivileges` would need a move to a custom `app://` scheme first. That fits #18.

### Gaps
- The electronjs.org rendered page and the blog/release notes (what changed recently) were not reachable. The checklist content comes from the main-branch source. The GitHub docs file does not mention ASAR integrity, which has its own tutorial that I did not fetch.
- The electron-builder `electronFuses` configuration key is not covered by the fuses doc. I could not confirm its syntax.

## 3. Custom protocol handlers (protocol.handle): path traversal and file read

### Takeaway
The 2026 advisories show that custom schemes can leak data across origins when CORS isn't enforced, and that `net.fetch` followed redirects into local files before the patched versions. Electron's guidance is to serve local content through `protocol.handle` so you control which files load. Validation has to be done by the handler itself.

### Cited Findings
- Electron recommends a custom protocol over `file://` "to limit which files can load", following the `protocol.handle` examples. — [security.md](https://raw.githubusercontent.com/electron/electron/main/docs/tutorial/security.md)
- Schemes with `supportFetchAPI` but no `corsEnabled` allowed cross-origin reads (CVE-2026-70604). `corsEnabled: true` "permits cross-origin reads rather than restricting them". — [GHSA-v3j7-r9gq-3gjw](https://github.com/electron/electron/security/advisories/GHSA-v3j7-r9gq-3gjw)
- File and HTTP protocol handlers allowed cross-origin reads without `corsEnabled` (GHSA-j84w-jfhq-vhvj, High, 2026). — [advisories p2](https://github.com/electron/electron/security/advisories?page=2)
- `net.fetch` redirects into the local file loader (CVE-2026-70605). Use `redirect: 'error'`/`'manual'` for untrusted URLs. — [GHSA-v64r-4m7r-3mvq](https://github.com/electron/electron/security/advisories/GHSA-v64r-4m7r-3mvq)
- `ProtocolResponse.url` reused the default session's cache (GHSA-r4w5-6pfg-jxp5). — [advisories p2](https://github.com/electron/electron/security/advisories?page=2)

### Inferences
- Inkling's `inkpic` handler validates well against traversal:
  - The host must be `p` with exactly two path parts.
  - Parts are URL-decoded and then checked. The id must match `ID_RE` and the name must match `PIC_RE`. Neither allows `/` or `\`, and neither can start with `.`, so `..` cannot be formed as a whole segment.
- The handler does not stop symlinks. `net.fetch(file://…)` follows a `pictures/<name>` that is a symlink to any file the user can read. In a shared Dropbox/Drive folder, a co-writer could plant such a link.
  - Impact: the file is shown in the page as an "image". Exfiltration needs a further step (backups embed pictures as data URLs via `collectImages`, which would copy the target's bytes into a backup).
  - Mitigation: `fs.lstat`/`realpath` and check that the resolved path is inside `projDir(id)/pictures`, or read the bytes with `fs.readFile` after the check and return `new Response(buf, {headers:{'content-type':…}})`. Restricting by extension or MIME (PIC_TYPES) also helps.
- For linked projects, `projDir` returns whatever path `settings.links` holds. `settings` is local, so this is not attacker-controlled unless settings.json is.
- Prefer reading the file directly over `net.fetch(file://…)` inside handlers, to avoid redirect and loader semantics.

### Gaps
- I did not fetch Electron's `protocol.handle` API doc (electronjs.org blocked), so official example code for path checks isn't quoted.

## 4. electron-updater / auto-update risks

### Takeaway
The known electron-updater CVE is CVE-2024-39698, a Windows code-signing verification bypass. It is fixed in 6.3.0-alpha.6, older than our period but the defining issue. In 2026 electron-builder fixed:
- an AppImage library-search-path code execution bug, CVE-2026-54672 (`app-builder-lib` < 26.15.0);
- a credential leak on cross-origin redirects, CVE-2026-54673 (`builder-util-runtime` < 9.7.0, electron-builder 26.0.20–26.14.x).

Unsigned builds leave the update channel's integrity to the HTTPS transport and the GitHub account alone.

### Cited Findings
- **CVE-2024-39698 / GHSA-9jxc-qjr9-vjxq:** a Windows code-signing bypass in electron-updater, fixed in 6.3.0-alpha.6. Rated High (CVSS 7.5 per Tenable). An attacker who controls the update manifest could make the app verify a different file than the one downloaded. Windows only. — [GitLab advisory](https://advisories.gitlab.com/npm/electron-updater/CVE-2024-39698/); [Tenable](https://www.tenable.com/plugins/cloud-security/413351); [Snyk](https://security.snyk.io/vuln/SNYK-JS-ELECTRONUPDATER-7431097)
- **Earlier (2020) electron-updater signature bypasses:**
  - The publisher name was compared to the certificate CN as a plain string (fixed in 4.2.2).
  - A filename parse error skipped verification (fixed in 4.3.1).
  - Doyensec showed RCE.
  - Sources: [Snyk 561421](https://snyk.io/vuln/SNYK-JS-ELECTRONUPDATER-561421); [Snyk 567704](https://security.snyk.io/vuln/SNYK-JS-ELECTRONUPDATER-567704); [Doyensec](https://blog.doyensec.com/2020/02/24/electron-updater-update-signature-bypass.html)
- **CVE-2026-54672 / GHSA-7g7r-gx96-252g (High, CVSS 7.8, CWE-427):**
  - AppImages built by `app-builder-lib` < 26.15.0 add an empty component to `LD_LIBRARY_PATH` (and `PATH`, `XDG_DATA_DIRS`, `GSETTINGS_SCHEMA_DIR`). That component means the working directory, so a library planted where the AppImage is launched gets loaded.
  - Fixed in 26.15.0.
  - Workarounds: set `LD_LIBRARY_PATH`, and don't run AppImages from world-writable directories.
  - Source: [GHSA-7g7r-gx96-252g](https://github.com/electron-userland/electron-builder/security/advisories/GHSA-7g7r-gx96-252g)
- **CVE-2026-54673 / GHSA-p2f4-r6v6-j797 (High, CVSS 4.0 8.2):**
  - `builder-util-runtime` stripped only the lowercase `authorization` header on cross-origin redirects, so `PRIVATE-TOKEN` and mixed-case `Authorization` leaked. This mainly hits the GitLab updater.
  - Fixed in 9.7.0 and electron-builder 26.15.0. The fix adds `addSensitiveRedirectHeader()`.
  - Source: [GHSA-p2f4-r6v6-j797](https://github.com/electron-userland/electron-builder/security/advisories/GHSA-p2f4-r6v6-j797)
- **NSIS installer arbitrary code execution (GHSA-r4pf-3v7r-hh55, High, Mar 2024; Windows).** — [electron-builder advisories](https://github.com/electron-userland/electron-builder/security/advisories)
- **eMudhra intermediate certificates:** Electron published "Mitigation for compromised eMudhra intermediate certificates" (High, Oct 2026). This touches TLS trust for any HTTPS update feed. — [advisories p1](https://github.com/electron/electron/security/advisories)

### Inferences
- Inkling's `electron-builder ^26.15.3` is past both 2026 builder fixes, and `electron-updater ^6.8.9` is past CVE-2024-39698. The lockfile should still be checked to confirm that `builder-util-runtime` resolves to ≥ 9.7.0, and that the CI building releases uses those versions.
- Inkling uses the public GitHub provider with no token in the app, so the token-leak issue does not apply.
- Inkling's builds are unsigned (CLAUDE.md: code signing is a future step; unsigned macOS uses "Download"). On Windows, electron-updater's publisher-signature check only works when the app is signed, so an unsigned app trusts `latest.yml` sha512 hashes delivered over HTTPS from GitHub.
  - Integrity then rests on GitHub account and release security: 2FA, restricted release workflow permissions, and protected tags.
  - Code signing (and on macOS, notarisation) is the main hardening step.
- Linux AppImage updates are not signature-verified by default as far as I know. This needs a source; see Gaps.

### Gaps
- No source fetched on how electron-updater verifies updates on macOS (it relies on Squirrel.Mac/code signature) or on Linux (sha512 only). I believe this is so but could not cite it.
- The ranges for the 2026 electron-builder CVEs were read from the advisories, but NVD could not be checked.

## 5. printToPDF and hidden windows loading untrusted HTML

### Takeaway
I found no 2025–2026 CVE specific to `printToPDF`. The risks come from the general rules:
- a page on `file://` can reach local files;
- a window without navigation and window-open handlers can be steered;
- several 2026 advisories show that popups and redirects can escape restrictions.

A hidden window rendering user-derived HTML should be sandboxed, have JS off, deny navigation and new windows, and ideally not use `file://`.

### Cited Findings
- "Pages running on `file://` have unilateral access to every file on your machine." — [security.md](https://raw.githubusercontent.com/electron/electron/main/docs/tutorial/security.md)
- The checklist says to limit navigation (`will-navigate`) and window creation (`setWindowOpenHandler`) on every webContents, through `app.on('web-contents-created')`. — [security.md](https://raw.githubusercontent.com/electron/electron/main/docs/tutorial/security.md)
- The `grantFileProtocolExtraPrivileges` fuse (enabled by default) gives `file://` pages extra privileges. Disable it if you don't serve from `file://`. — [fuses.md](https://raw.githubusercontent.com/electron/electron/main/docs/tutorial/fuses.md)
- 2026 advisories on navigation through redirects and popups:
  - "HTTP redirect followed into local file loader" (GHSA-v64r-4m7r-3mvq).
  - "Windows opened from links do not inherit the opener's session or webPreferences" (GHSA-9vrx-2w5f-5mw4).
  - Popups dropping sandbox restrictions (GHSA-hq2x-r82h-9wj4, GHSA-gr2m-v5gq-v685).
  - Sources: [advisories p1](https://github.com/electron/electron/security/advisories), [p2](https://github.com/electron/electron/security/advisories?page=2), [p3](https://github.com/electron/electron/security/advisories?page=3)

### Inferences
- Inkling's PDF window already sets `javascript: false` and `sandbox: true`. With JS disabled, the main risks are:
  1. **Declarative navigation.** `<meta http-equiv="refresh">` works without JS, as do links (no clicks in a hidden window). The window has no `will-navigate` handler.
  2. **Resource loads.** A `file://` page can embed `<img>`/`<iframe src="file:///…">` local files into the printed PDF, and can request remote URLs (a tracking beacon).
  3. The `headerTemplate` is built from `o.header`/`o.font` and is HTML-escaped (`esc`), which is good.
- Mitigations:
  - Add `will-navigate` → `preventDefault`, `setWindowOpenHandler` → deny, and `will-redirect` blocking on the PDF window. Better, use one `app.on('web-contents-created')` hook for all contents.
  - Give it its own `session` (`partition`) with `webRequest.onBeforeRequest` allowing only the temp file and the bundled fonts.
  - Inject a strict CSP meta tag (`default-src 'none'; style-src 'unsafe-inline' file:; font-src file:; img-src data: inkpic:`) into the HTML before writing it.
  - Make sure every user string in the HTML is escaped (scene text, titles, book matter, link URLs), as the PDF builders in the page presumably do. This needs checking in the JS export code.
  - Delete the temp file in a `finally` block, and write it into a fresh `mkdtemp` directory so other local users can't swap it.

### Gaps
- I found no sourced material on `printToPDF`-specific exploitation in 2025–2026.

## 6. Files from shared cloud folders (Dropbox/Drive) as untrusted input

### Takeaway
I found no Electron advisory specific to sync folders. The relevant 2026 lessons are:
- An attacker who can write to a directory the app reads from or runs in can get code execution or file disclosure (CVE-2025-55305 needs a writable app folder; CVE-2026-54672 needs a writable launch directory).
- A shared project folder is input written by other people, so it must be treated as untrusted: symlinks, odd file names, oversized or malformed JSON, and HTML/script in text fields.

### Cited Findings
- ASAR integrity can be bypassed when the app "is launched from a filesystem the attacker has write access too" (CVE-2025-55305). — [GHSA-vmqv-hx8q-j7mg](https://github.com/electron/electron/security/advisories/GHSA-vmqv-hx8q-j7mg)
- AppImage code execution via a library planted in a writable launch directory (CVE-2026-54672). Advice: don't run from world-writable directories. — [GHSA-7g7r-gx96-252g](https://github.com/electron-userland/electron-builder/security/advisories/GHSA-7g7r-gx96-252g)

### Inferences
- For Inkling, a co-writer (or anyone with write access to the shared folder) controls:
  - `project.json`, `info.json` and `pictures/*`;
  - `.inkling-here/*.json` (presence: name, scene, version, shown in the UI);
  - sync conflict copies picked up by `STRAY_RE`.
- **Defences to check and recommend:**
  1. Resolve symlinks (`fs.realpath`/`lstat`) and refuse any file in `pictures/`, `backups/` or `.inkling-here/` that is a symlink or resolves outside the project folder, both when reading pictures and when listing strays.
  2. Cap the sizes of JSON and pictures before parsing.
  3. Validate every field after parsing. Inkling's normalizers (`normTl`, `normPet`…) do this in the page, and main should validate ids and names, as `ID_RE`/`PIC_RE` already do.
  4. Escape every string from a shared project and presence files before inserting it into HTML. The CSP blocks inline script only if it lacks `'unsafe-inline'`, so check the CSP string in `prepare.js`.
  5. Never pass a value from a shared file to `shell.openExternal`, `shell.openPath` or a file path without validation. Book `links[{label,url}]` from a shared project are a candidate: only allow `https:`/`mailto:` when they are opened or exported.
  6. Avoid prototype pollution when merging (`__proto__`, `constructor` keys in maps keyed by ids). Inkling already uses `hasOwnProperty` for `settings.links`.
- These are inferences from general principles, not cited Electron guidance.

### Gaps
- I did not find sourced 2025–2026 research specifically on symlink attacks through Dropbox/Drive/OneDrive sync folders against desktop apps. Whether these services preserve symlinks when syncing differs by service (Dropbox follows or stores links depending on platform), and I could not confirm it with a source.
- OWASP, Doyensec, Trail of Bits and Bishop Fox 2025–2026 Electron write-ups were not reached within the tool budget.
