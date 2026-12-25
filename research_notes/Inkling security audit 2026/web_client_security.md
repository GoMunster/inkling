# Client-side web application security, 2025–2026 (single-file vanilla JS app, no server, localStorage, file import/export)

Research note: hacks.mozilla.org, cheatsheetseries.owasp.org and developer.mozilla.org could not be fetched from this session (blocked by the session's network allowlist), so the findings below come from search-result summaries of those and other pages, not full-page reads. Where a claim rests on one secondary source, that is said.

## 1. DOM XSS: innerHTML/insertAdjacentHTML, attribute injection, SVG/MathML, javascript:/data: URLs, and current defences (escaping, Trusted Types, Sanitizer API/setHTML, DOMPurify)

### Takeaway
DOM XSS through HTML-string sinks is still the main client-side risk. Two platform defences became broadly usable in 2026. Trusted Types reached Baseline in February 2026 (Chrome, Firefox 148, Safari 26). The Sanitizer API (`Element.setHTML()`, `Document.parseHTML()`, `new Sanitizer()`) shipped in Firefox 148 (Feb 2026) and Chrome/Edge 146 (Mar 2026), but not Safari. Sanitizers, DOMPurify included, keep getting mutation-XSS (mXSS) bypasses, so a hand-built HTML string with context-correct escaping, or DOM APIs such as `textContent`, is still the base layer.

### Cited Findings
- Firefox 148 turned on the HTML Sanitizer API: the `Sanitizer` constructor, `Element.setHTML()` and `Document.parseHTML()`. Mozilla's Hacks blog called it the first browser to ship this standardized API; Firefox 148 was released 2026-02-24 — [Mozilla dev-platform intent to ship](https://groups.google.com/a/mozilla.org/g/dev-platform/c/9ddjRQbYKuk); [Mozilla Hacks, "Goodbye innerHTML, Hello setHTML"](https://hacks.mozilla.org/2026/02/goodbye-innerhtml-hello-sethtml-stronger-xss-protection-in-firefox-148/); [web-features explorer: Sanitizer](https://web-platform-dx.github.io/web-features-explorer/features/sanitizer/)
- Chrome 146 (stable 10 March 2026) lists the Sanitizer API under Security. It is described as a way to "remove content that might execute script from arbitrary, user-supplied HTML content" — [Chrome 146 release notes](https://developer.chrome.com/release-notes/146); [New in Chrome 146](https://developer.chrome.com/blog/new-in-chrome-146)
- web.dev lists support as Chrome 146, Edge 146 and Firefox 148, with Safari unsupported. Its examples show the default sanitizer stripping script-running content such as an `onerror` handler on `<img>` — [web.dev: Safe DOM manipulation with the Sanitizer API](https://web.dev/articles/sanitizer). The web-features explorer had not yet marked Chrome as supported when indexed, so the sources disagree on timing — [web-features explorer](https://web-platform-dx.github.io/web-features-explorer/features/sanitizer/)
- `element.setHTML()` "allows inserting HTML like element.innerHTML but without the security risks (like XSS)" — [Mozilla bug 1954437](https://bugzilla.mozilla.org/show_bug.cgi?id=1954437)
- Trusted Types API: Baseline "newly available" since February 2026. Firefox enabled it by default in 148, and Safari 26 had already shipped it. caniuse shows Firefox for Android support starting slightly later (151) — [MDN Trusted Types API](https://developer.mozilla.org/en-US/docs/Web/API/Trusted_Types_API); [Mozilla intent to ship Trusted Types](https://groups.google.com/a/mozilla.org/g/dev-platform/c/WA8vLAbvzB0); [web.dev Feb 2026 Baseline digest](https://web.dev/blog/baseline-digest-feb-2026); [caniuse trusted-types](https://caniuse.com/trusted-types)
- DOMPurify advisories in 2025–2026:
  - CVE-2025-26791 (Feb 2025): mXSS from an incorrect template-literal regex when `SAFE_FOR_TEMPLATES` is true; fixed in 3.2.4 — [GitLab advisory](https://advisories.gitlab.com/npm/dompurify/CVE-2025-26791/)
  - CVE-2025-15599: missing textarea rawtext handling in the `SAFE_FOR_XML` regex allows an attribute-sanitization bypass. Affects 3.1.3–3.2.6 and 2.5.3–2.5.8; fixed in 3.2.7, and the 2.x branch reportedly unpatched — [Tenable](https://www.tenable.com/cve/CVE-2025-15599); [GitLab advisory](https://advisories.gitlab.com/npm/dompurify/CVE-2025-15599/)
  - 2026 advisories (search summaries only, not verified against the primary advisories):
    - CVE-2026-41239: `SAFE_FOR_TEMPLATES` bypass in `RETURN_DOM` mode; fixed in 3.4.0 — [GitLab advisory](https://advisories.gitlab.com/npm/dompurify/CVE-2026-41239/)
    - CVE-2026-49459: `IN_PLACE` mode with clobbered root elements — [OSV](https://osv.dev/vulnerability/CVE-2026-49459)
    - CVE-2026-65912: URI validation bypass when `ADD_ATTR` is a predicate function, before 3.3.2 — [Red Hat bugzilla](https://bugzilla.redhat.com/show_bug.cgi?id=2506427)
- mXSS mechanism: the HTML parser switches into the SVG or MathML namespace at `<svg>`/`<math>`, where `<style>` content parses differently. The pattern `div.innerHTML = DOMPurify.sanitize(x)` lets markup reparse into a different namespace (for example via MathML `mglyph`/`malignmark`), which bypassed DOMPurify. Gareth Heyes then bypassed the patch — [PortSwigger Daily Swig](https://portswigger.net/daily-swig/dompurify-mutation-xss-bypass-achieved-through-mathml-namespace-confusion); [Securitum write-up](https://securitum.com/resources/pentest-chronicles/mutation-xss-via-namespace-confusion-dompurify)
- RUSTSEC-2025-0071 (2025-09-21): the ammonia sanitizer did not correctly strip namespace-incompatible tags, which led to mXSS after removal. Namespace confusion is still producing sanitizer bugs in 2025 — [RustSec](https://rustsec.org/advisories/RUSTSEC-2025-0071)
- PortSwigger's "Scalable Vector Grief" tested eight SVG sanitizers and bypassed six. Its first technique switches one element's XML namespace to XHTML so the browser renders HTML inside the SVG — [PortSwigger Research](https://portswigger.net/research/scalable-vector-grief)
- Sonar's mXSS overview notes that DOMParser has scripting disabled, but sanitized output is later placed into a live, scripting-enabled DOM, where it can mutate — [SonarSource: mXSS](https://www.sonarsource.com/blog/mxss-the-vulnerability-hiding-in-your-code/)
- Client-side prototype pollution most often ends in DOM XSS or a bypassed security control, through "gadgets" that read polluted properties (see §3) — [MDN: Prototype pollution](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/Prototype_pollution)

### Inferences
- For an app that builds UI from template strings with an `esc()` helper, every interpolation has to match its context:
  - text content: escape `& < >`
  - quoted attribute values: escape `& < > " '`, and always quote attributes
  - URL attributes (`href`, `src`, `xlink:href`, `action`): escaping alone is not enough. Allow only `http:`, `https:`, `mailto:` and app-internal schemes, and `data:image/*` only for `<img src>`, never in `href`. `javascript:` survives HTML escaping because `&#106;avascript:` decodes back. Strip whitespace and control characters before checking the scheme.
  - inline event handler attributes and `<style>`/`style=`: never interpolate user data there. JS-string and CSS contexts need different escaping.
  - SVG built from user data: values in `<text>` need text escaping, and colours, sizes and ids should be checked against a strict whitelist such as `#rrggbb`, a token name or a number. `fill="url(...)"` and `href` in SVG are URL contexts.
- Where text alone is needed, `textContent`/`createTextNode` are the safe sinks. `setAttribute` is safe for non-URL, non-`on*` attributes.
- Trusted Types (`Content-Security-Policy: require-trusted-types-for 'script'`) would make every `innerHTML` assignment fail unless it passes through a named policy. In a large app that builds everything with `innerHTML`, adoption means routing all sinks through one `trustedTypes.createPolicy('ink', {createHTML})` with a default policy. Report-only mode (`Content-Security-Policy-Report-Only`) would show the sinks first. It can be delivered by `<meta>`, but report-only cannot (see §2).
- `setHTML()` is not a drop-in replacement yet because Safari lacks it. Feature-detect: `if (Element.prototype.setHTML) el.setHTML(s); else …` with a fallback (escaping-only templates, or a pinned DOMPurify). It also strips by default, which can break intentional markup.
- If DOMPurify is ever used, pin ≥ the latest 3.x. Avoid `SAFE_FOR_TEMPLATES`, `RETURN_DOM`, `IN_PLACE` and predicate-style `ADD_ATTR`, which are the modes the 2025–2026 CVEs hit, and sanitize the final string that goes into the sink. Do not sanitize and then edit the result.

### Gaps
- I could not read the Mozilla Hacks post or MDN directly, so I can't confirm details such as which elements `setHTML` always strips even with a permissive config, or whether `setHTMLUnsafe` exists in both engines.
- No Safari Sanitizer API ship date found.

## 2. CSP for single-file apps (inline scripts, nonces/hashes, strict-dynamic): what it can and can't do

### Takeaway
A single HTML file with one big inline `<script>` and inline `<style>` can still use a meaningful CSP through a `<meta http-equiv="Content-Security-Policy">` tag. Use a `sha256-…` hash of the script, plus `object-src 'none'; base-uri 'none'`, with `connect-src`/`img-src`/`font-src` limited to what's needed. Meta-delivered CSP cannot set `frame-ancestors`, `sandbox` or reporting. It is bypassed by any injection placed before the meta tag. It also does not stop DOM XSS from the app's own trusted script unless Trusted Types is added.

### Cited Findings
- CSP can be delivered in a `<meta>` tag, but an HTTP header is preferred. `frame-ancestors`, `sandbox` and reporting are not supported in meta-tag CSPs. An injection placed before the meta tag bypasses the CSP — [web.dev: Mitigate XSS with a strict CSP](https://web.dev/csp-xss); [Chrome Lighthouse: CSP effective against XSS](https://developer.chrome.com/docs/lighthouse/best-practices/csp-xss)
- Nonce- and hash-based policies avoid the known bypasses of host allowlists. Google recommends `'strict-dynamic'` over allowlists, with an allowlist fallback for browsers without support — [web.dev csp-xss](https://web.dev/csp-xss)
- `'strict-dynamic'` lets an already-trusted script load more script through non-parser-inserted script elements. CSP3 also lets hash sources match external scripts that carry matching `integrity` metadata — [W3C CSP Level 3](https://www.w3.org/TR/CSP)

### Inferences
- A nonce needs a server to mint a fresh value per response, so a static single file should use a hash. The build step (`build.js`) could compute `sha256` of the final inline script and write it into the meta CSP, so the hash never drifts.
- A suitable policy for a no-server app that only loads Google Fonts:

  ```
  default-src 'none';
  script-src 'sha256-…';
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src https://fonts.gstatic.com;
  img-src 'self' data: blob:;
  connect-src 'self';
  object-src 'none';
  base-uri 'none';
  form-action 'none'
  ```

  Inline `style=""` attributes need `'unsafe-inline'` in `style-src`, or `'unsafe-hashes'`. CSS injection is a lower-impact risk than script injection.
- What CSP does: it blocks injected `<script>`, inline `on*=` handlers (when `'unsafe-inline'` is absent from `script-src`) and `javascript:` URL navigation. It limits where stolen data can be sent (`connect-src`, `img-src`; partial only, since navigation and DNS prefetch can still leak). It blocks `<object>`/`<embed>`.
- What CSP doesn't do: it doesn't stop the app's own code writing attacker HTML into `innerHTML` that abuses existing script logic, and it doesn't stop CSS or markup injection used for UI spoofing. It doesn't protect exported files opened elsewhere. It does not apply if a host page (artifact iframe) imposes its own CSP, in which case the stricter of the two policies wins.
- A meta CSP stops inline event handlers attached through `onclick="…"` strings in generated HTML. If the app relies on those, it must move to `addEventListener` or delegation before enforcing.
- The desktop build already uses a strict CSP (per project notes). The browser/artifact build is where a meta CSP would add protection.

### Gaps
- I found no authoritative 2025–2026 guide specific to hashing a single bundled inline script. The practice above is inferred from the general guidance.

## 3. Malicious file imports: JSON prototype pollution, ZIP/DOCX (zip and decompression bombs with DecompressionStream, path traversal), browser XML parsing, oversized inputs and ReDoS

### Takeaway
`JSON.parse` itself is safe, but merging or copying parsed objects with key-by-key assignment can pollute `Object.prototype` through `__proto__`, or `constructor.prototype`. `DecompressionStream` has no output cap, so a ZIP/DOCX reader must count inflated bytes itself and ignore the sizes the archive declares. Browser XML parsing with `DOMParser` has no XXE (no external entities are fetched). Size caps on input files, entry counts and string lengths are the practical defence against memory and CPU exhaustion.

### Cited Findings
- `JSON.parse('{"__proto__":{…}}')` creates an ordinary own property named `__proto__`. The danger comes when that object is merged into another via `Object.assign()`, `for…in` copy loops or recursive merge, because the assignment triggers the `__proto__` setter. Recursive or deep merges reach the shared `Object.prototype`, while a one-level `Object.assign` changes only the target's own prototype. Object spread does not trigger setters — [MDN: JavaScript prototype pollution](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/Prototype_pollution)
- A denylist of the string `__proto__` alone is not enough, because `constructor` → `prototype` reaches the same object with two ordinary keys (as lodash's history shows). Mitigations: safe merge implementations, and never path-assigning with untrusted keys — [Socket glossary: prototype pollution](https://socket.dev/glossary/prototype-pollution); [CodeQL: prototype-polluting merge call](https://codeql.github.com/codeql-query-help/javascript/js-prototype-pollution)
- OWASP WSTG covers client-side prototype pollution testing, with DOM Invader and ppmap as tools — [OWASP WSTG: Testing for Prototype Pollution](https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/07-Input_Validation_Testing/22-Testing_for_Prototype_Pollution)
- `DecompressionStream` decompresses a stream; MDN documents no size limit — [MDN: DecompressionStream()](https://developer.mozilla.org/docs/Web/API/DecompressionStream/DecompressionStream). Hardened ZIP readers enforce a cap during inflation, because a header can lie about uncompressed size. JSZipp's `maxEntrySize` is "enforced during inflate", and it uses native `DecompressionStream` — [jsDelivr: web-jszipp README](https://cdn.jsdelivr.net/npm/web-jszipp@1.0.8/README.md)
- Another reader counts bytes per chunk and throws past a limit instead of sizing buffers from the attacker-controlled central-directory size field — [unpkg: neurolink zipEntryReader.js](https://app.unpkg.com/@juspay/neurolink@13.22.1/files/dist/processors/archive/zipEntryReader.js)
- A decompression bomb "can be as small as a few kilobytes but expand to gigabytes"; libraries offer `maxOutputSize` — [datastream.js compress docs](https://datastream.js.org/docs/packages/compress). Ratio limits (decompressed:compressed) are another common control — [Skyhigh SWG: decompression bombs](https://success.skyhighsecurity.com/Skyhigh_Secure_Web_Gateway_(On-Prem)/Secure_Web_Gateway_Product_Guide/Best_Practices/Common_Issues/Prevent_Memory_Exhaustion_from_Decompression_Bomb_Attacks)
- Background: the 2016 Black Hat "I Came to Drop Bombs" audit of compression libraries — [Black Hat US-16 Marie](https://www.blackhat.com/docs/us-16/materials/us-16-Marie-I-Came-to-Drop-Bombs-Auditing-The-Compression-Algorithm-Weapons-Cache.pdf)

### Inferences
- Prototype pollution in the import path (JSON backup restore, project import, desktop `DESK.read`):
  - Normalizers that build new objects field by field from known keys (e.g. `norm*()` functions) are the right pattern.
  - Generic loops of the form `for (k in src) dst[k] = src[k]` over imported maps keyed by user-controlled ids (scene ids, entity ids, `meta.gone`, `meta.days`, `meta.scenes`, `meta.contIgnore`, `writers`, `ticks`) are the risk. Copy those into `Object.create(null)` maps, or skip `__proto__`/`constructor`/`prototype` keys, or check `Object.hasOwn`.
  - Three-way merge code (`mergeProjects`) that walks keys of two untrusted copies needs the same guard.
  - A quick check: `Object.freeze(Object.prototype)` in tests, or importing a crafted `{"__proto__":{"polluted":1}}` file in a test and asserting `({}).polluted === undefined`.
- ZIP/DOCX import:
  - Cap the input file size, the number of entries and the total inflated bytes, with a per-entry counter in a `TransformStream` piped after `DecompressionStream('deflate-raw')`. Never trust local-header or central-directory sizes for allocation. Reject entries whose inflate ratio is absurd.
  - Path traversal (`../`) in entry names is not exploitable in a browser that only reads entries by name into memory. It matters only if the desktop build ever writes entries to disk (Electron main), where names must be checked.
- XML via `DOMParser`:
  - Browsers do not fetch external entities, so classic XXE does not apply.
  - Internal entity expansion ("billion laughs") is a memory/CPU concern. Bounding the inflated XML size keeps it in check. Check `parsererror` results.
  - Treat all text read from `word/document.xml`/`styles.xml` as untrusted and escape it before any HTML rendering (style names, headings, table text).
- ReDoS: regexes run over user text (name linker built from user names and aliases, `DOCX_CH_RE`, `STRAY_RE`, the `PK_*` mood regexes, find/replace with user regex) can backtrack catastrophically.
  - Escape user strings before putting them into a `RegExp` (`s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')`).
  - Avoid nested quantifiers.
  - Where users supply raw regex, run it on bounded input, or warn.
- Images: data-URL images from imports should be checked as `data:image/(png|jpeg|gif|webp)`. `image/svg+xml` data URLs inside `<img>` can't run script, but if ever inlined as markup they can.

### Gaps
- No 2025–2026 CVE specifically about browser-side DOCX/ZIP parsing was found. The guidance is general.
- I did not find authoritative per-browser numbers for DOMParser entity-expansion limits.

## 4. Generated exports as attack vectors: EPUB/XHTML, DOCX XML, CSV/formula, HTML exports

### Takeaway
Exports carry the writer's text, and in shared or imported projects a co-writer's text, into other programs. 2025–2026 saw a run of EPUB-reader XSS and even RCE CVEs in which a crafted EPUB's markup ran script in the reader. An app generating EPUB/XHTML/DOCX must XML-escape every text node and attribute and emit no script, so its books can't carry payloads. CSV exports must neutralise formula prefixes.

### Cited Findings
- 2025–2026 EPUB reader vulnerabilities:
  - CVE-2025-52880 (Komga 1.8.0–1.21.3): stored XSS when an admin opens a malicious EPUB; fixed in 1.22.0 — [NVD CVE-2025-52880](https://nvd.nist.gov/vuln/detail/CVE-2025-52880)
  - CVE-2026-34529 (File Browser < 2.62.2): stored XSS in EPUB preview — [SentinelOne](https://www.sentinelone.com/vulnerability-database/cve-2026-34529/)
  - CVE-2026-55408 (Koodo Reader ≤ 2.3.0, Electron): RCE because the IPC handler enabled `nodeIntegrationInSubFrames` and chapter HTML was rendered with unsanitized `innerHTML` — [NVD CVE-2026-55408](https://nvd.nist.gov/vuln/detail/CVE-2026-55408)
  - CVE-2026-42451 (Grimmory EPUB reader fails to sanitize embedded JS) — [SentinelOne](https://www.sentinelone.com/vulnerability-database/cve-2026-42451/)
  - A Readest DOMPurify config forbade only `<script>`, leaving other vectors open (search summary only)
- Background: Black Hat EU 2021 research found universal XSS in browser-extension EPUB readers and a Kindle exploit via an SVG image element, and argued that script in EPUB should need user consent — [Black Hat EU-21 Franken](https://i.blackhat.com/EU-21/Wednesday/EU-21-Franken-How-Your-Ebook.pdf); [PortSwigger Daily Swig](https://portswigger.net/daily-swig/epub-vulnerabilities-electronic-reading-systems-riddled-with-browser-like-flaws)
- CSV injection: cells beginning with `=`, `+`, `-`, `@` are read as formulas. OWASP's list now also includes tab (0x09) and carriage return (0x0D), plus full-width variants. Mitigation: wrap each field in double quotes and prefix risky cells with a single quote (or a tab for Excel), escaping embedded quotes. Excel can undo the escaping on save and reopen, and "there is no universal CSV sanitization strategy" — [OWASP: CSV Injection](https://owasp.org/www-community/attacks/CSV_Injection); [OWASP WSTG: Testing for CSV Injection](https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/07-Input_Validation_Testing/21-Testing_for_CSV_Injection); [CWE-1236](https://cwe.mitre.org/data/definitions/1236)

### Inferences
- XML exports (EPUB XHTML/OPF/NCX, DOCX `document.xml`, `core.xml`):
  - Every interpolated value must be XML-escaped (`& < > " '`).
  - Strip characters illegal in XML 1.0 (C0 controls except tab/LF/CR, U+FFFE/FFFF, lone surrogates). Otherwise EPUBCheck fails and Word reports the file as corrupt, which is a robustness issue rather than a security one.
  - Metadata such as title, author, ISBN, description, `links[].url` (the book's "also by"/links page) and chapter titles is the most likely to be missed.
  - Links written into EPUB/HTML/PDF need the same scheme allowlist as in §1, so a `javascript:` URL in Book details can't end up in a published book.
  - Image ids and file names placed in the manifest should come from the app, not from user text.
- HTML/Markdown exports and the print iframe (`printDocHtml`, preview frames): these are HTML built from user text, so the same escaping applies. Rendering them in an iframe with `sandbox` (no `allow-scripts`) or `srcdoc` plus a CSP limits the damage if escaping is missed.
- Desktop: Electron's `printToPDF` of generated HTML should run in a window with `nodeIntegration:false`, `contextIsolation:true` and `sandbox:true`. The Koodo Reader RCE shows what happens otherwise.
- CSV: apply the OWASP prefix rule if any CSV export exists (word history, sessions, timeline).

### Gaps
- I found no 2025–2026 DOCX-specific injection CVE affecting generators. The risk is mostly malformed files and link schemes.

## 5. localStorage risks, clipboard HTML paste, irrelevant APIs

### Takeaway
localStorage has no access control against same-origin script: any XSS reads the whole manuscript and the writer's name/device id, and can exfiltrate them where CSP allows. The defence is preventing XSS and limiting outbound connections with CSP, not encrypting storage. Pasted HTML is untrusted markup and should be parsed into an inert document, reading only the needed features (bold, italic, underline, text), never inserted as HTML. speechSynthesis and Web Audio have no meaningful attack surface here.

### Cited Findings
- Common client-side entry points for injection gadgets include URL query/fragment parsers and `postMessage` handlers. Client-side impact is usually DOM XSS — [MDN: Prototype pollution](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/Prototype_pollution)
- DOMParser documents are created with scripting disabled, but their nodes become dangerous once moved into the live document — [SonarSource: mXSS](https://www.sonarsource.com/blog/mxss-the-vulnerability-hiding-in-your-code/)

### Inferences
- localStorage:
  - Treat everything read back from localStorage (`inkling:look`, `inkling:me`, `inkling:hall`, `inkling:dex`, `inkling:pv`, `inkling:pos:*`, `inkling:img:*`) as untrusted input. Another same-origin page on the same host, a browser extension, or an older or newer app version could have written it. Validate it as strictly as imported files, e.g. a stored image must be `data:image/…`, and colours/fonts written into CSS variables must be whitelisted.
  - When a plain file is opened in a browser from `file://`, origin rules vary: Chrome gives each file an opaque origin, while Firefox has its own rules. Hosting under a shared domain (e.g. GitHub Pages `user.github.io`) means all repos under that domain share one localStorage origin.
  - Quota: ~5 MB per origin in most browsers. `setItem` throws `QuotaExceededError`, which must be caught so a full store doesn't silently lose work.
- Clipboard paste: an `htmlChars`-style approach is right (DOMParser into an inert doc, walk nodes, keep only text plus b/i/u flags). Never assign clipboard HTML to `innerHTML` of a live element, or copy attributes or `style` values through unvalidated. Plain-text paste via `clipboardData.getData('text/plain')` inserted as text nodes is safe.
- Drag-and-drop images (`bindPicDrop`): read as File/Blob, check the MIME type and size, and re-encode through a canvas if resizing. That also strips SVG and odd formats.
- speechSynthesis, Web Audio and `content-visibility` carry no exploit relevance. The only privacy point is that `speechSynthesis.getVoices()` is a fingerprinting surface, which is not a concern for a local app.

### Gaps
- No 2025–2026-specific sources were searched for localStorage quota behaviour or `file://` origin changes. The statements above are background knowledge and should be checked before they are cited.

## 6. Running inside a sandboxed iframe host (Claude artifact): postMessage origin checks, sandbox flags

### Takeaway
If the app listens for `message` events (host bridge, `window.claude`, print or preview frames), it must check `event.source`, plus `event.origin` against an explicit allowlist. A check that the origin equals `window.origin` is fooled when both are `"null"` (sandboxed frames and popups inheriting the sandbox). Outgoing messages must name an exact `targetOrigin`, never `"*"`, whenever they carry data. A frame given both `allow-scripts` and `allow-same-origin` with same-origin content can remove its own sandbox.

### Cited Findings
- A sandboxed iframe's origin serializes as `"null"`, so `event.origin === window.origin` passes when both sides are null. Popups opened from a sandboxed frame without `allow-popups-to-escape-sandbox` also get a null origin — [Intigriti: Exploiting postMessage vulnerabilities](https://www.intigriti.com/researchers/blog/hacking-tools/exploiting-postmessage-vulnerabilities); [HackTricks: PostMessage vulnerabilities](https://book.hacktricks.xyz/pentesting-web/postmessage-vulnerabilities)
- With `"*"` as `targetOrigin`, the message goes to whatever document is currently in the target window, so it can leak cross-origin. CodeQL flags this as "Cross-window communication with unrestricted target origin" — [CodeQL js-cross-window-information-leak](https://codeql.github.com/codeql-query-help/javascript/js-cross-window-information-leak/)
- Validate the origin by strict equality against an allowlist. Handlers that navigate or `innerHTML` message data can be chained into XSS — [Synack write-up (via search)](https://www.synack.com/?p=25928); [PortSwigger: Controlling the web message source](https://portswigger.net/web-security/dom-based/controlling-the-web-message-source); [Salesforce secure coding: postMessage](https://developer.salesforce.com/docs/atlas.en-us.secure%5Fcoding%5Fguide.meta/secure%5Fcoding%5Fguide/secure_coding_postmessage.htm)
- An old Mozilla bug described changing `sandbox` flags after the iframe is attached as not fully applied. Set sandbox flags before inserting or navigating the frame (status of the bug unverified) — [Mozilla bug 1522702](https://bugzilla.mozilla.org/show_bug.cgi?id=1522702)

### Inferences
- For frames the app creates itself (print iframe, ebook preview, sandboxed export previews):
  - Prefer `sandbox` with no `allow-scripts`, or with `allow-same-origin` only if the parent must measure layout (the paginator does). Never give both `allow-scripts` and `allow-same-origin` to a frame that renders user-derived HTML; that combination equals no sandbox.
  - If the parent must reach into the frame's DOM (measuring for pagination), the frame needs `allow-same-origin`. Its content must then contain no script, which the escaping in §1/§4 guarantees.
- Inside the Claude artifact host, the app is the child. It should not trust messages from `window.parent` unless they come through the host's own API (`window.claude`). Any custom `message` listener should check `event.source === window.parent` and a known origin. Do not use `document.referrer` or `location.ancestorOrigins` as auth.
- Opening links from the app: use `rel="noopener noreferrer"` on `target=_blank`. The desktop app should send external links to the OS browser (`shell.openExternal`) after a scheme check (`https:`, `mailto:` only).

### Gaps
- I did not find public documentation of the Claude artifact iframe's exact sandbox flags or CSP, so what the host already enforces is unknown.

## 7. Supply chain for small JS projects: npm dev dependencies, GitHub Actions pinning, Google Fonts privacy

### Takeaway
2025 had three landmark incidents for small JS repos:
- tj-actions/changed-files (March), a compromised Action that dumped CI secrets into logs
- the Qix/chalk/debug phishing takeover (September 8), a browser crypto-stealer in packages with billions of weekly downloads
- the self-replicating Shai-Hulud worm (September), which spread through install scripts and stolen tokens, with a 2.0 wave in November

The defences that work for a dev-deps-only project:
- pin Actions to full commit SHAs
- run `npm ci` from a committed lockfile
- disable install scripts, and use a release-age cooldown
- keep CI tokens least-privilege

Separately, loading Google Fonts from Google's CDN sends visitors' IPs to Google; a German court held that a GDPR violation.

### Cited Findings
- tj-actions/changed-files (CVE-2025-30066): compromised in March 2025, possibly enabled by the earlier compromise of `reviewdog/action-setup@v1` (CVE-2025-30154). All versions through v45.0.7 were affected. The malicious code printed CI secrets into workflow logs (window roughly 12–15 March 2025). Advice: pin every Action to a commit SHA, not a tag, and rotate any secrets exposed in the window — [CISA alert](https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-github-action-cve-2025-30066); [NVD](https://nvd.nist.gov/vuln/detail/CVE-2025-30066); [Orca Security](https://orca.security/resources/blog/github-action-tj-actions-changed-files-compromised/); [SentinelOne](https://www.sentinelone.com/vulnerability-database/cve-2025-30066); [StepSecurity](https://www.stepsecurity.io/blog/harden-runner-detection-tj-actions-changed-files-action-is-compromised)
- Pinning tools: `pinact` rewrites `uses:` references to commit SHA plus a semver comment — [Classmethod: hardening GitHub Actions with pinact](https://dev.classmethod.jp/en/articles/hardening-github-actions-with-pinact-commit-sha-semver/)
- Qix/chalk/debug compromise (8 Sept 2025): a phishing email from a lookalike npm-support domain ("update 2FA before 10 Sept") took over the maintainer's account. Malicious versions included `debug@4.4.2`, `chalk@5.6.1`, `ansi-styles@6.2.2` and `supports-color@10.2.1`; counts range from 18 to 25+ packages depending on source. The payload was a browser-side crypto-wallet interceptor, live for about two hours. GitHub repos were unaffected; only the registry was — [The Register](https://www.theregister.com/2025/09/08/dev_falls_for_phishing_email); [Wiz](https://wiz.io/blog/widespread-npm-supply-chain-attack-breaking-down-impact-scope-across-debug-chalk); [Palo Alto Networks](https://www.paloaltonetworks.com/blog/cloud-security/NPM-supply-chain-attack/); [Kudelski Security](https://www.kudelskisecurity.com/research/npm-supply-chain-attack); [Sonatype](https://www.sonatype.com/blog/npm-chalk-and-debug-packages-hit-in-software-supply-chain-attack?hs_amp=true)
- Shai-Hulud (Sept 2025): CISA reported a self-replicating worm in 500+ npm packages that ran malicious scripts on install and stole credentials, tokens and repository and CI secrets, including GitHub tokens. CISA advised dependency reviews, checking cached versions, and rotating developer secrets — [CISA alert, 23 Sept 2025](https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem); [CERT/CC VU#534320](https://kb.cert.org/vuls/id/534320); [Unit 42](https://unit42.paloaltonetworks.com/NPM-supply-chain-attack/)
- Shai-Hulud 2.0 (Nov 2025): about 500 more packages compromised, per NZ NCSC on 25 Nov 2025. I found no separate CISA alert for that wave — [NCSC NZ](https://www.ncsc.govt.nz/alerts/supply-chain-compromise-impacting-npm-ecosystem/)
- Package-manager defences:
  - pnpm `minimumReleaseAge` delays installing versions until they are N minutes old. pnpm 10 blocks dependency install scripts by default, and pnpm 11 defaults to a 24-hour delay — [pnpm: Mitigating supply chain attacks](https://pnpm.io/supply-chain-security); [Socket: pnpm 11 defaults](https://socket.dev/blog/pnpm-11-adds-new-supply-chain-protection-defaults)
  - npm CLI added a release-age cooldown (`min-release-age`, in days) and bulk OIDC trusted-publishing configuration around Feb 2026 — [Socket: npm introduces minimumReleaseAge](https://socket.dev/blog/npm-introduces-minimumreleaseage-and-bulk-oidc-configuration)
  - `ignore-scripts=true` in `.npmrc` disables lifecycle scripts such as `postinstall` — [lirantal/npm-security-best-practices](https://github.com/lirantal/npm-security-best-practices); [Snyk: npm best practices after Shai-Hulud](https://snyk.io/articles/npm-security-best-practices-shai-hulud-attack)
  - Trusted publishing (OIDC from GitHub Actions) means npm accepts only versions with a valid attestation. pnpm argues registry defences need client-side cooldowns and script blocking alongside them — [pnpm blog, 5 Dec 2025](https://pnpm.io/blog/2025/12/05/newsroom-npm-supply-chain-security); [Evil Martians: secure npm release 2026](https://evilmartians.com/chronicles/the-secure-way-to-release-an-npm-package)
- Google Fonts: Landgericht München I (3 O 17493/20, 20 Jan 2022) awarded €100 damages under GDPR Art. 82 because a site sent a visitor's dynamic IP to Google by embedding Google-hosted fonts without consent. The court noted the fonts can be self-hosted. It is a single regional ruling, not appellate precedent — [activeMind.legal](https://www.activemind.legal/en/guides/ruling-google-fonts/); [The Register](https://www.theregister.com/2022/01/31/website_fine_google_fonts_gdpr/); [The Hacker News](https://thehackernews.com/2022/01/german-court-rules-websites-embedding.html)

### Inferences
- For this repo (Prettier and Playwright as dev deps, an Electron desktop package with electron-builder/electron-updater, GitHub Actions for tests, EPUBCheck and releases):
  - Pin every `uses:` to a 40-char SHA with a version comment, and let Dependabot/Renovate update the pins.
  - Set `permissions: contents: read` at workflow top level and widen only for the release job.
  - Avoid `pull_request_target` with checkout of PR code.
  - Commit `package-lock.json` and use `npm ci`.
  - Add `ignore-scripts=true` to `.npmrc` where possible. Electron itself needs its postinstall to download the binary, so the desktop folder may need `npm rebuild electron` or an explicit allow.
  - Add `min-release-age=3` (npm ≥ the 2026 CLI that supports it).
  - Verify any downloaded JARs (EPUBCheck) by checksum.
  - Protect release secrets (code-signing, GH_TOKEN for electron-updater) with environment protection rules.
- A compromised dev dependency can't reach end users through `index.html` unless the build step (`build.js` is dependency-free; Prettier only reformats) injects code. The real exposure is developer machines and CI secrets, plus the desktop app's bundled `node_modules` (Electron runtime deps), which ship to users. The desktop's runtime dependency tree deserves the strictest pinning.
- Google Fonts in the browser/artifact build: each launch sends the user's IP and Referer to Google. The desktop build already bundles fonts. Self-hosting or inlining (base64 `@font-face` in the single file, which costs file size) removes both the privacy issue and a third-party dependency, and lets the CSP drop `fonts.googleapis.com`/`fonts.gstatic.com`. If Google Fonts stay, mention them in a privacy note, and use `crossorigin` and `referrerpolicy="no-referrer"` on the stylesheet link.

### Gaps
- I couldn't confirm the exact npm CLI version and key spelling for the release-age cooldown from a primary npm source (only Socket and community guides).
- I didn't look into Electron-specific 2025–2026 CVEs or the electron-updater signature-verification history (Electron hardening is assumed to be covered by another researcher).
