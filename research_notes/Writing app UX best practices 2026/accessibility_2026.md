# Accessibility requirements and best practices (2026) for a desktop (Electron) + web writing app

Research note: the WebFetch tool could not reach w3.org, eur-lex.europa.eu, webaim.org, ccpc.ie or electronjs.org from this session (host not allowed). All findings below come from web search result summaries pointing to those and other pages. Where I could not check the primary text, I say so. Figures should be checked on the primary page before anyone quotes them publicly. Statements tagged "(general knowledge, unverified here)" are mine and have no fetched source.

## 1. WCAG 2.2 (and WCAG 3 status): which success criteria matter most for an editor app

### Takeaway
WCAG 2.2 AA (Oct 2023) is still the benchmark in 2026, and courts and regulators use it (or 2.1 AA). WCAG 3 is a Working Draft (latest Sept 2026) and won't be final before roughly 2028. For a writing app, the criteria most likely to fail are new in 2.2: 2.4.11 Focus Not Obscured, 2.5.7 Dragging Movements and 2.5.8 Target Size. Older ones also matter: keyboard (2.1.1), focus visible (2.4.7), contrast (1.4.3/1.4.11), name/role/value (4.1.2), status messages (4.1.3), and animation/pause (2.2.2, 2.3.3).

### Cited Findings
- WCAG 2.2 became a W3C Recommendation on 5 Oct 2023 — [EU AccessibleEU Centre](https://accessible-eu-centre.ec.europa.eu/content-corner/news/wcag-22-officially-w3c-recommendation-2023-10-06_en)
- WCAG 2.2 added 9 new success criteria and removed 1 (4.1.1 Parsing) — [W3C What's New in WCAG 2.2](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/); [Deque WCAG 2.2 Updates](https://dequeuniversity.com/resources/wcag-2.2)
- **2.4.11 Focus Not Obscured (Minimum), AA:** when an element has keyboard focus, it must not be entirely hidden by page content. 2.4.12 (Enhanced) is AAA (no part hidden) — [W3C What's New in 2.2](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/)
  - Relevance: sticky toolbars, toasts, the floating pet, sticky-note layers and bottom bars can cover the focused element or the caret.
- **2.5.8 Target Size (Minimum), AA:** pointer targets at least 24×24 CSS px, with exceptions (spacing, inline, equivalent control, essential). 2.5.5 (AAA) asks for 44×44 — [W3C What's New in 2.2](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- **2.5.7 Dragging Movements, AA:** anything done by dragging must also be possible with a single pointer and no drag (e.g. tap/click buttons), unless dragging is essential — [W3C What's New in 2.2](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/)
  - Relevance: drag-reorder in binder and outline, the corkboard, timeline cards, map pins and bubbles, sticky notes, pane resizers.
- **3.3.8 Accessible Authentication (Minimum), AA:** no cognitive function test (e.g. memorising or transcribing a password, puzzles) at any login step unless an alternative or assist exists (paste, password managers). 3.3.9 is AAA — [W3C What's New in 2.2](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/)
  - Relevance: licence-key entry and any future cloud login must allow paste and autofill.
- The other new criteria: 2.4.13 Focus Appearance (AAA), 3.2.6 Consistent Help (A: help mechanisms appear in the same relative place across pages), 3.3.7 Redundant Entry (A: don't make users re-enter information they already gave in the same process) — [W3C What's New in 2.2](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/); [WebAIM WCAG 2.2](https://webaim.org/standards/wcag/wcag22)
- Exact thresholds (from memory of the spec, not fetched):
  - 2.4.13 asks for a focus indicator at least as large as a 2 CSS px perimeter, with 3:1 contrast between focused and unfocused states.
  - 1.4.3 is 4.5:1 for normal text and 3:1 for large text.
  - 1.4.11 is 3:1 for UI components and graphics.
  - (General knowledge, unverified here.)
- WCAG 3 status:
  - W3C published WCAG 3 Working Drafts in March 2026 and, per W3C's WCAG 3 intro and a third party, 10 Sept 2026. W3C says WCAG 3 "is not expected to be a completed W3C standard for a few more years" and that "WCAG 2.2 will not be deprecated" when it is published — [W3C WCAG 3 Introduction](https://www.w3.org/WAI/WCAG3); [W3C news Mar 2026](https://www.w3.org/WAI/news/2026-03-03/wcag3); [WCAG 3 Explainer Sept 2026](https://www.w3.org/TR/2026/DNOTE-wcag-3.0-explainer-20260910/)
  - AbilityNet (as of Feb 2026): not finalised before 2028; Candidate Recommendation draft planned for Q4 2027 — [AbilityNet](https://abilitynet.org.uk/resources/digital-accessibility/what-expect-wcag-30-web-content-accessibility-guidelines)
  - Deque reports the drafts introduced 174 new "outcomes" — [Deque](https://www.deque.com/blog/w3c-unveils-174-new-outcomes-for-wcag-3-0/)
- Animation:
  - 2.2.2 Pause, Stop, Hide (A) covers animation the page starts by itself.
  - 2.3.3 Animation from Interactions (AAA) covers non-essential motion triggered by user interaction. Use prefers-reduced-motion in CSS (technique C39) or matchMedia in JS (SCR40) — [W3C Understanding 2.3.3](https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions); [W3C C39](https://w3.org/WAI/WCAG22/Techniques/css/C39)

### Inferences
- For a writing app, the most useful order of work is:
  1. The keyboard can reach every feature, including canvases.
  2. A visible focus that is never hidden.
  3. Contrast in both light and dark themes, including faded "muted" text and placeholder colours.
  4. Accessible names on icon-only buttons.
  5. A non-drag alternative for every drag.
  6. 24px minimum targets for small icons (binder ⋯, colour swatches, close ×).
  7. Live-region status messages for saves, toasts and word-goal cheers (4.1.3).
- Aim for WCAG 2.2 AA. Watch WCAG 3, but don't design to it yet.

### Gaps
- I could not fetch the W3C normative text to quote the exact exception wording for 2.5.8 and 2.4.11.
- I did not find a projected WCAG 3 timeline published by W3C itself.

## 2. Legal: European Accessibility Act (EAA), ADA, Section 508, for a small indie seller

### Takeaway
The EAA has applied since 28 June 2025 to a closed list of products and services sold to EU consumers. Standalone consumer application software (a writing app) is **not a listed product**. It is reached only through listed **services**: (a) the **e-commerce** journey where consumers buy it online, and (b) **e-books and dedicated e-book reading software**. **Microenterprises** (fewer than 10 staff, and ≤ €2M turnover or balance sheet) are **exempt for services**, but not for products. So a true solo or indie seller is very likely exempt from the EAA's service obligations, though not a larger studio. EPUBs the app *exports* are the author's or publisher's product. The app helps users comply by producing EPUB Accessibility 1.1-conformant files with metadata. In the US, no DOJ technical rule covers private businesses under ADA Title III. Courts use WCAG 2.1 AA as the de facto benchmark, and lawsuits are rising. Section 508 binds federal agencies only, mattering only if selling to government.

### Cited Findings
- **EAA microenterprise:** Article 3(23) defines a microenterprise as fewer than 10 persons AND annual turnover or balance sheet total ≤ €2M (the two financial tests joined by "or"). Article 4(5) exempts microenterprises *providing services* from the service requirements; product obligations still apply. Example given: 8 staff with €2.3M turnover is not exempt.
  - Sources: [Accessimo](https://accessimo.co.uk/guides/eaa-microenterprise-exemption); [WebYes](https://www.webyes.com/blogs/eaa-who-needs-to-comply/); [Adviita](https://adviita.com/guides/european-accessibility-act-small-business); [Level Access](https://www.levelaccess.com/european-accessibility-act-eaa/)
  - Caveat: one source warns the and/or wording has been misreported elsewhere — [Going Stellar](https://goingstellar.ro/research/european-accessibility-act-online-stores/)
- Ireland's regulator (CCPC) published microenterprise guidance. Its draft states that EAA requirements "do not apply to microenterprises providing services" and lists e-books and dedicated software among the covered services. It was a 2025 consultation draft and may have changed — [CCPC guidelines for microenterprises](https://www.ccpc.ie/business/enforcement/accessibility/european-accessibility-act-guidelines-for-microenterprises/); [CCPC draft PDF](https://www.ccpc.ie/business/wp-content/uploads/sites/3/2025/04/Microenterprise-Guidelines-Consultation-Draft-1-3.pdf). Luxembourg also has a microenterprise guide — [OSAPS guide](https://accessibilite-produits-services.public.lu/dam-assets/publications/osaps-guide-micro-entreprises-en.pdf)
- **Scope:**
  - Article 2(1) products cover hardware, terminals and operating systems; "Application software isn't on this list."
  - Article 2(2) services are a closed list: e-commerce, consumer banking, e-books, transport, electronic communications, AV media access; only when provided to consumers.
  - E-commerce services are defined as services provided at a distance via websites/apps, at the consumer's request, with a view to concluding a consumer contract. Practical test: "if individuals can sign up and pay for your product, that purchase journey is an e-commerce service."
  - The e-books category includes the dedicated reading software.
  - Sources: [You-Source](https://www.you-source.com/blogs/european-accessibility-act-what-applies); [Synthetixis](https://synthetixis.com/writing/european-accessibility-act-apps); [Accessible.org scope](https://accessible.org/eaa-scope-products-services/); [Wikipedia: EAA](https://en.wikipedia.org/wiki/European_Accessibility_Act)
  - Conflicting broader claims ("applies to all companies that provide … software") exist in vendor marketing and look wrong against the closed list.
- As of Oct 2026, one source reports the Commission's harmonised-standards list had accessibility references only for public-sector web and apps, so nothing yet gives a presumption of conformity for private apps — reported via search summary of [FromNine](https://www.fromnine.com/en/insights/european-accessibility-act-digital-services) (not verified).
  - In practice EN 301 549 (which includes WCAG 2.1 AA) is the reference people use (general knowledge, unverified here).
- E-books vs e-readers are a hard case for the "fundamental alteration" and "disproportionate burden" exceptions — [Taylor Wessing](https://www.taylorwessing.com/en/interface/2025/accessibility/key-eu-accessibility-act-exemptions-and-the-challenges-they-pose)
- **EPUB and the EAA:**
  - The W3C Group Note "EPUB Accessibility – EU Accessibility Act Mapping" (latest Aug 2025) maps EAA Annex I (Sections III and IV e-books) to EPUB Accessibility 1.1. It argues EPUB can meet all the e-book technical requirements.
  - Fixed-layout EPUBs cannot meet some requirements, e.g. reflow and changing text formatting.
  - Presenting the accessibility information is a job for reading systems and stores; providing it is the e-book's job.
  - DRM must not block accessibility features.
  - Source: [W3C EPUB a11y–EAA mapping, Aug 2025](https://www.w3.org/TR/2025/NOTE-epub-a11y-eaa-mapping-20250818/)
- EPUB Accessibility 1.1 is a W3C Recommendation. It requires schema.org accessibility metadata in the package document, and 1.1.1 drafts (2025) keep that even for books that don't meet the conformance criteria. accessMode/accessModeSufficient rules have an open issue — [EPUB Accessibility 1.1](https://www.w3.org/TR/epub-a11y-11/); [EPUB Accessibility 1.1.1 WD](https://www.w3.org/TR/2025/WD-epub-a11y-111-20250910)
- **US ADA Title III:**
  - DOJ "has not yet promulgated a clear technical accessibility standard" for Title III — [ABA Business Law Today, Aug 2025](https://www.americanbar.org/groups/business_law/resources/business-law-today/2025-august/digital-accessibility-under-title-iii-ada/)
  - Seyfarth predicts no new Title III regulations in 2026. Seyfarth counted 3,117 federal website-accessibility suits under Title III in 2025, up 27% from 2024 — [Seyfarth ADA Title III blog, Mar 2026](https://www.adatitleiii.com/2026/03/2026-crystal-ball-what-to-expect-in-the-ada-title-iii-universe-this-year/)
  - Courts reference WCAG 2.1 AA as the de facto standard — [ABA](https://businesslawtoday.org/2025/08/digital-accessibility-under-title-iii-of-the-ada/)
  - Title II (state and local government) web and app deadlines were pushed back one year by an interim final rule on 20 Apr 2026, and NFB is challenging it — [Duane Morris](https://blogs.duanemorris.com/techlaw/tag/ada/); [NFB complaint](https://nfb-drupal.gke-prod.acro.nfb.org/sites/default/files/2026-05/NFB%20Complaint%20-%20AS%20FILED.pdf)
- Section 508 covers federal agencies' procurement, not private consumer apps (general knowledge, unverified here).
  - If selling to US public bodies or universities, buyers usually ask for a VPAT/ACR (general knowledge).

### Inferences
- For an indie seller under 10 people and €2M turnover:
  - The EAA likely imposes no legal obligation on the app or its checkout.
  - The checkout on a payment platform (Paddle, Gumroad, Lemon Squeezy, app stores) is largely the platform's responsibility anyway.
  - Accessibility is then a market and ethics choice, not a legal one. It is still a selling point to authors who must now ship accessible EPUBs to EU stores and publishers.
- If the business grows past the threshold, the online sales and checkout journey is the most clearly in-scope part, followed by any e-book reading feature. Arguably that includes Inkling's ebook preview, though that is a stretch: it is a preview of the author's own book, not consumer e-book reading.
- The bigger business lever is **exports**:
  - Publishers and larger self-publishers selling e-books in the EU are not exempt, and stores increasingly expect accessibility metadata.
  - A Vellum/Atticus competitor that writes EPUB Accessibility 1.1 metadata by default has a real feature edge:
    - `schema:accessMode`, `accessModeSufficient`, `accessibilityFeature` (e.g. `tableOfContents`, `readingOrder`, `structuralNavigation`, `alternativeText`, `pageNavigation`), `accessibilityHazard` and `accessibilitySummary`
    - `dcterms:conformsTo` "EPUB Accessibility 1.1 – WCAG 2.x Level AA"
    - Semantic headings, `lang`, alt text for images, a page list for print equivalents, no fixed layout
    - Running DAISY Ace in CI alongside EPUBCheck (general knowledge, unverified here)
- US exposure for a downloadable desktop app from a tiny seller is low. Lawsuits mostly target websites of consumer businesses. The marketing website is the most likely target, so keep it WCAG 2.1/2.2 AA.

### Gaps
- I could not fetch the Directive text on EUR-Lex to quote Art. 3(23), 4(5) and Annex I directly.
- I could not confirm whether any member state law extends the EAA to standalone apps.
- KDP's or Apple Books' current handling of EPUB accessibility metadata was not found in this session.
- Ace by DAISY's current status was not checked.
- UK law (Equality Act 2010) was not researched.

## 3. Accessible contenteditable / rich-text editors; canvases and drag alternatives

### Takeaway
A contenteditable editor needs:
- `role="textbox"`, `aria-multiline="true"` and an accessible name (e.g. "Scene text: <title>").
- Formatting buttons with `aria-pressed` that follows the caret.
- A polite live region for formatting and status changes.
- Careful caret handling, because custom re-rendering (like Inkling's relinking spans) can confuse screen readers.

VoiceOver/Safari is the weakest combination, and manual testing with NVDA, JAWS and VoiceOver is unavoidable. Drag, canvases (maps, timelines, boards) and reorderable lists need keyboard and button equivalents plus announcements.

### Cited Findings
- Baseline for contenteditable: `role="textbox"`, `aria-multiline="true"`, accessible name, `aria-describedby` for help. Without ARIA some screen readers don't recognise contenteditable as editable — [contenteditable.realerror.com accessibility](https://contenteditable.realerror.com/docs/accessibility/); [case CE-0323](https://contenteditable.realerror.com/cases/ce-0323-accessibility-screen-reader-role-textbox/)
- Formatting feedback: contenteditable gives none by itself. Use a live announcer ("Bold formatting applied") and `aria-pressed` on B/I/U synced to the selection's real state — [Domternal: WCAG 2.1 AA in a rich text editor](https://dev.to/thomasnowheredev/making-domternal-accessible-what-wcag-21-aa-actually-looks-like-in-a-rich-text-editor-4nii); [ezud: Accessible rich text editor design](https://ezud.com/accessible-rich-text-editor-design/)
- ARIA on contenteditable may not be announced properly by VoiceOver in Safari, and VoiceOver may not announce content changes. Several editor projects admit they haven't tested with NVDA or VoiceOver — [ezud](https://ezud.com/accessible-rich-text-editor-design/); [Domternal](https://domternal.dev/blog/making-a-rich-text-editor-accessible-wcag-21-aa/)
- Drag-and-drop alternatives:
  - Space or Enter picks up, arrows move, Space drops, Escape cancels — [dnd-kit accessibility guide](https://mintlify.com/clauderic/dnd-kit/guides/accessibility); [Smashing: Dragon Drop](https://www.smashingmagazine.com/2018/01/dragon-drop-accessible-list-reordering/)
  - Simple Move up/down buttons work for keyboard, touch and screen reader users — [Inclusive Android Apps](https://buttondown.com/inclusive-android-apps/archive/inclusive-android-apps-5-the-problem-of-drag-and-and-drop/)
  - Announce pickup, each position change and drop or cancel in a live region. Use assertive only for rapid positional messages — [GitHub Primer drag-and-drop pattern](https://primer.style/accessibility/patterns/drag-and-drop); [React Aria](https://react-aria.adobe.com/blog/drag-and-drop)
  - GitHub documented building an accessible sortable list — [GitHub blog](https://github.blog/engineering/user-experience/exploring-the-challenges-in-creating-an-accessible-sortable-list-drag-and-drop/); Atlassian Pragmatic DnD guidelines suggest menu-based "Move to…" actions as the alternative — [Atlassian](https://atlassian.design/components/pragmatic-drag-and-drop/accessibility-guidelines/)
- Keep focus on the moved item and announce its new position. Reorder the real DOM so visual, reading and keyboard order match — [DEV: accessible reorderable list](https://dev.to/therizwansaleem/building-an-accessible-reorderable-list-in-frontend-apps-3co1); [Chrome for Developers](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/drag-and-drop)
- **Electron:**
  - Chromium's accessibility tree is off by default for performance, and turns on automatically when assistive tech (JAWS, NVDA, VoiceOver) is detected.
  - `app.setAccessibilitySupportEnabled()` lets an app turn it on from a preference.
  - On macOS, third-party AT can set `AXManualAccessibility`. There was a bug fix for setting it (PR #38102, backported to Electron 23).
  - Sources: [Electron accessibility docs](https://electronjs.org/docs/latest/tutorial/accessibility); [Electron PR #38102](https://github.com/electron/electron/pull/38102); [Apple dev forum](https://developer.apple.com/forums/thread/659755)

### Inferences (applied practice; general knowledge, not individually sourced)
- **Editor:**
  - Give `#ed` the attributes `role="textbox" aria-multiline="true" aria-label="<scene title>"`.
  - Make sure name-link spans don't become focusable or interactive inside the textbox. Expose them as plain text, or offer a separate command to open the linked page.
  - Announce B/I/U toggles, smart-quote changes (silently), split or merge results, and saves via a single shared `aria-live="polite"` region; toasts should use it.
  - Don't steal focus on autosave.
  - Typewriter scrolling and caret-follow must not move focus.
- **Read aloud** already exists (speechSynthesis). It should not fight with a running screen reader. Offer rate and voice choice.
- **Spellcheck:** native spellcheck in Electron (`webFrame`/session spellchecker) helps dyslexic writers. Keep it on and configurable.
- **Canvases** (map, relationship map, family tree, timeline, corkboard, brainstorm), WAI-ARIA practice:
  - Make each card, pin or bubble a focusable element in a logical order (e.g. `role="listitem"` / `button` with a name).
  - Arrow keys move the selection or position (with Shift for bigger steps). Enter opens the side panel.
  - Have a "Move to…" or "Connect to…" command or dialog as the non-drag alternative.
  - Show a text or table view of the same data (e.g. timeline as a list by lane, family tree as an outline, relationship map as a list of relationships). For complex visualisations, a parallel list or table is the most robust screen-reader route.
  - Pan and zoom by keyboard (+/−/arrows) and with on-screen buttons.
- **Pane resizers** (`#szL`/`#szR`) should be `role="separator"` with `aria-valuenow` and arrow-key resizing (the APG window splitter pattern), plus a menu-based width option.
- **Electron:** test with VoiceOver on macOS and NVDA on Windows against the packaged app, not just the browser build. The strict CSP and offline fonts don't affect the AX tree.

### Gaps
- I found no primary-source test data on exactly how NVDA, JAWS and VoiceOver speak formatting inside contenteditable in 2026.
- I could not fetch the W3C ARIA APG patterns (textbox, window splitter, grid, tree) in this session; they should be read directly.
- I found no source on Electron's 2026 accessibility regressions.

## 4. Writers with dyslexia, ADHD, low vision, RSI: helpful features

### Takeaway
The evidence says *spacing, size, contrast control and choice* help. Special "dyslexia fonts" (OpenDyslexic, Dyslexie) show no reliable reading benefit (2026 meta-analysis), though some users like them. Offer them as an option, not a cure. Other features that help:
- Adjustable font, size, line height, line width and letter/word spacing
- Off-white or tinted themes and dark mode
- Read aloud (proofing)
- Dictation-friendliness (OS dictation, Dragon, Voice Control and Voice Access must work in the editor)
- Focus modes that fade the rest of the text
- Reduced motion
- Full keyboard operation (RSI)
- Gentle, non-shaming goals for ADHD writers

### Cited Findings
- Dyslexia fonts:
  - A 2026 meta-analysis in *Annals of Dyslexia* found no consistent or reliable effect of "dyslexia-friendly" fonts, including OpenDyslexic, on reading speed or accuracy — [Azzarello et al. 2026 (Strathprints)](https://strathprints.strath.ac.uk/97732/)
  - Wery & Diliberto: OpenDyslexic vs Arial and Times showed no improvement. Edutopia reports it slightly reduced speed and accuracy. Date is 2016 online, 2017 print — [PMC5629233](https://pmc.ncbi.nlm.nih.gov/articles/PMC5629233); [Edutopia](https://www.edutopia.org/article/do-dyslexia-fonts-actually-work/)
  - For Dyslexie, the reading-speed advantage disappeared when Arial's letter and word spacing was matched, which suggests spacing does the work — [Springer: A special font for people with dyslexia](https://link.springer.com/article/10.1007/s11881-016-0127-1); [PubMed 27194598](https://pubmed.ncbi.nlm.nih.gov/27194598/)
- **BDA style guide** (as summarised; I did not fetch the 2023 original):
  - Dark text on a light, not pure white, background with enough contrast; avoid green and red/pink.
  - A plain single-colour background.
  - 12–14pt body (some need larger), headings at least 20% larger.
  - Sans-serif, e.g. Arial or Verdana (general knowledge of the guide).
  - Sources: [Ako Aotearoa copy of Dyslexia Friendly Style Guide 2023](https://ako.ac.nz/assets/Knowledge-centre/ALNACC-Resources/Dyslexia-resources/230907-Dyslexia-Friendly-Style-Guide.pdf); [Wigan copy](https://www.wigan.gov.uk/Docs/PDF/Business/Professionals/SEN/HEFA/Dyslexia-Style-Guide.pdf)
  - Line height ≥ 1.5 per Ulster University and Dyslexia Scotland — [Ulster](https://www.ulster.ac.uk/accessibility-standards/creating-and-improving-accessible-content); [Dyslexia Scotland](https://dyslexiascotland.org.uk/dyslexia-friendly-typed-formats)
- Smashing Magazine describes adding a "dyslexia-friendly mode" (font, spacing, colour) as a user toggle — [Smashing 2021](https://smashingmagazine.com/2021/11/dyslexia-friendly-mode-website)
- WCAG 1.4.12 Text Spacing: content must survive line height 1.5, paragraph spacing 2×, letter spacing 0.12em and word spacing 0.16em (general knowledge, unverified here).
- **ADHD:**
  - iA Writer's Focus Mode fades all but the current sentence or paragraph. iA argues it curbs re-reading and tweaking (perfectionism) and markets this as ADHD-friendly — [iA: An ADHD-friendly writing app](https://ia.net/topics/an-adhd-friendly-writing-app)
  - Dictation is recognised assistive tech for people who struggle with writing, including ADHD. Compose verbally, then dictate — [Understood.org](https://www.understood.org/en/articles/dictation-speech-to-text-technology)
  - Vendor claims about dictation and ADHD (Wispr Flow, Voibe) are marketing, not independently verified — [Wispr Flow](https://wisprflow.ai/post/how-wispr-flow-can-help-individuals-with-adhd); [Voibe](https://www.getvoibe.com/resources/best-dictation-software-for-adhd.md)

### Inferences
- Inkling already has several of these:
  - `LOOK` editor font, line height and width
  - Light and dark themes
  - Typewriter mode
  - Focus mode
  - Read aloud with highlight
  - Focus timer
  - Smart quotes
- Possible additions:
  - Letter and word spacing controls
  - A tinted or "paper" background option (cream, pastel) with checked contrast
  - Optional OpenDyslexic or Atkinson Hyperlegible font. Atkinson is free on Google Fonts, from the Braille Institute, aimed at low vision (general knowledge).
  - "Fade other paragraphs" focus (iA-style)
  - UI zoom independent of editor size (Ctrl+= in Electron)
  - Respect OS text scaling
  - High-contrast or forced-colors support (`@media (forced-colors: active)`, for Windows High Contrast)
  - Read-aloud rate control and word-level highlight
- **RSI:**
  - Every action needs a keyboard shortcut and a command palette (Inkling has Ctrl+P and Ctrl+K).
  - No hover-only or drag-only actions.
  - Make sure OS dictation and Dragon/Voice Control can insert text into the contenteditable. Custom `beforeinput` handling (smart quotes, Enter) must not break `insertText` and `insertReplacementText` events from dictation (risk to test).
  - Visible labels match accessible names (WCAG 2.5.3) so voice users can say "click Export".
- **ADHD:**
  - Distraction controls (hide stats, pet, word counts).
  - Short sprints (already there: the focus timer).
  - To-do lists (already there).
  - Avoid guilt mechanics, e.g. Inky running away after `LIFE.away` days and looking "sad" or "dusty". Some writers find these motivating; for others, especially those with depression or ADHD, they can bring shame. Offer a gentle or "no-guilt" mode. That is a judgment call, not sourced.

### Gaps
- I could not access the BDA's own 2023 page to confirm its current figures.
- I found no rigorous research specific to writing software (as opposed to reading) for dyslexic or ADHD users.
- RSI-specific ergonomic software guidance was not found.

## 5. Gamified and animated elements (confetti, animated pets, sound)

### Takeaway
Treat confetti, level-up bursts, pet animations and peeking pets as non-essential motion:
- Turn them off or make them static under `prefers-reduced-motion: reduce`.
- Provide in-app toggles too.
- Any auto-playing motion over 5 s needs pause/stop (2.2.2).
- Never flash more than 3 times per second (2.3.1).
- Sounds (chimes) must be optional and off-able.
- Announce celebrations in text (live region) so screen-reader users get the reward without the visual.

### Cited Findings
- 2.3.3 (AAA) covers motion triggered by interaction, e.g. confetti after an action; 2.2.2 (A) covers motion the page starts itself. Essential animation is exempt, decorative confetti is not, and policies should say so — [W3C Understanding 2.3.3](https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions); [Drupal issue](https://www.drupal.org/node/2928103)
- For JS-driven effects (canvas confetti, Lottie, GSAP), check `matchMedia('(prefers-reduced-motion: reduce)')` and skip the effect or swap in an instant state change. Also give a site-level toggle as a fallback — [W3C SCR40](https://www.w3.org/WAI/WCAG22/Techniques/client-side-script/SCR40); [MDN media queries for accessibility](https://developer.mozilla.org/en-us/docs/Web/CSS/Guides/Media_queries/Using_for_accessibility); [Acquia](https://docs.acquia.com/web-governance/can-users-turn-motion-animation-triggered-interaction)
- 2.2.2 requires pause/stop/hide for auto-starting motion lasting over 5 s, and 2.3.1 forbids more than 3 flashes per second (general knowledge, unverified here).
- Audio playing over 3 s needs a stop or volume control (1.4.2) (general knowledge, unverified here).

### Inferences
- Inkling already has `LOOK.confetti`, `LOOK.petTalk` (chatty/quiet/off) and `LOOK.peek`, plus a sound option in `pomo`.
  - Default confetti off when `prefers-reduced-motion: reduce` matches.
  - Make idle pet animations (bobbing, blinking, peek pop-ups) honour reduced motion.
  - Make sure the peeking pet (`#peek`) and toasts never cover the caret or focused control (2.4.11).
- Pet speech bubbles and cheers should go to a polite live region, or be `aria-hidden` with a summary toast, so screen readers aren't flooded while the user types. "Peek" remarks while typing should probably not be announced at all.
- Pet SVGs are decorative: `aria-hidden="true"` or `role="img"` with a short label. Room and wardrobe items need text names.
- Give the gamified layer one master switch ("Quiet mode: no pet, no confetti, no sounds"). Some professional writers will want it. That is a UX inference, not sourced.

### Gaps
- I found no published research on gamification in writing tools and its effect on disabled users.

## 6. Testing tools and practical checks

### Takeaway
Automate with axe-core in Playwright (Inkling already uses Playwright). Pass the WCAG 2.2 tags explicitly, then run manual keyboard, screen-reader, zoom and contrast passes. Automated tools catch only about 40–60% of issues.

### Cited Findings
- Playwright documents `@axe-core/playwright` (AxeBuilder) and says plainly that automated testing cannot catch all WCAG violations. Its example tags are wcag2a, wcag2aa, wcag21a and wcag21aa (matching Accessibility Insights) — [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing)
- For WCAG 2.2 AA in axe, pass wcag2a, wcag2aa, wcag21a, wcag21aa **and** wcag22aa. wcag22aa alone runs essentially one rule (target-size). The source says target-size is not run by default — [TestMu axe-core guide](https://www.testmuai.com/blog/axe-core/) (verify against current axe-core release notes)
- Deque's coverage report: on average 57.38% of issues found in its audits were caught by axe-core automated tests — [Deque Automated Accessibility Coverage Report](https://www.deque.com/automated-accessibility-coverage-report/)
- In a 2026 Deque experiment (React app, 48 known WCAG 2.2 defects), an AI agent running axe via Playwright found 38%; with Deque's paid Axe MCP it found 62% — [Deque research](https://www.deque.com/get-predictable-results-using-claude-for-accessibility-testing/)
- WebAIM Million 2026 (Feb 2026 scan of top 1M home pages):
  - 95.9% of pages had detectable WCAG 2 failures (94.8% in 2025), averaging 56.1 errors per page (+10.1%).
  - Pages had 1,437 elements on average (+22.5%) and over 133 ARIA attributes per page.
  - The same six error types have led for seven years. Secondary sources give 2026 rates of:

    | Error type | Pages affected |
    |---|---|
    | Low-contrast text | ~83.9% |
    | Missing alt text | ~53% |
    | Missing form labels | ~51% |
    | Empty links | ~46% |
    | Empty buttons | ~31% |

  - Sources: [WebAIM Million](https://webaim.org/projects/million/); [Aaron Gustafson summary](https://www.aaron-gustafson.com/notebook/links/the-webaim-million-the-2026-report-on-the-accessibility-of-the-top-1000000-home-pages/); [Nexer Digital](https://www.nexerdigital.com/news-and-thoughts/the-webaim-million-report-2026-what-it-tells-us); [Zurb Radar](https://radar.zurb.com/article/webaim-959-of-home-pages-failed-on-contrast-and-labels-the-same-six-errors-for-seven-years)
  - Conflict: a cached WebAIM page showed different numbers (79.1% contrast, 55.5% alt). Those match an earlier year, so check before quoting.
- Other tools (general knowledge, unverified here):
  - Lighthouse's accessibility audit uses a subset of axe.
  - Microsoft Accessibility Insights for Web, with its "FastPass" and guided "Assessment", and Accessibility Insights for Windows, which inspects UIA trees and helps with the Electron app.
  - Chrome DevTools accessibility tree.
  - macOS Accessibility Inspector.
  - NVDA (free), JAWS (paid), VoiceOver (built in), Narrator.
  - DAISY Ace for EPUB accessibility checking.
  - Colour contrast analysers (TPGi CCA).

### Inferences: a practical check list for Inkling
1. **CI (Playwright):** add an axe scan per main view:
   - Writing view, corkboard, outline, timeline, map, family tree, Book details, Export dialog, Settings
   - Light **and** dark themes
   - Tags `['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']`
   - Fail on new violations (keep a baseline of known exceptions)
2. **Keyboard pass** (unplug the mouse):
   - Every binder action, every dialog (focus trapped and returned), every canvas, every drag (a non-drag alternative exists)
   - Esc closes
   - A visible focus ring that is never hidden by sticky bars, toasts or the pet (2.4.7, 2.4.11)
3. **Screen reader pass:**
   - NVDA + the Electron build on Windows; VoiceOver + the Electron build on macOS
   - Write a paragraph, bold a word, split a scene, use find/replace, export
   - Check announcements and that the caret is not lost on relink or re-render
4. **Zoom and reflow:**
   - 200% text zoom and 400% at 1280px (1.4.4, 1.4.10); the tabbed layout below 1080px helps
   - Text spacing bookmarklet (1.4.12)
   - Windows High Contrast / forced-colors
5. **Contrast:** check every token pair in both palettes:
   - Muted text, placeholder, disabled-looking controls, selected binder rows
   - Status colours (plan ahead/behind), timeline lane colours, sticky-note colours
   - Focus ring 3:1
   - Text 4.5:1, UI 3:1
   - Colour must not be the only cue (1.4.1). Plot-thread colours and plan status need text or icons too.
6. **Motion and sound:** set the OS to reduce motion. Confetti, pet idle animation and smooth scrolling should stop. Chime off by default or easy to mute.
7. **Targets:** at least 24×24px for the binder's small icons, colour swatches, sticky-note controls, close buttons and timeline resize handles.
8. **EPUB export:** add DAISY Ace to the CI EPUBCheck job. Write the schema.org accessibility metadata and the `conformsTo` statement. Require alt text for images (cover, maps) at export, with a preflight warning when it's missing.
9. **Accessibility statement:**
   - Publish one on the website and in Help: known issues, contact, conformance target (WCAG 2.2 AA).
   - Not legally needed for a microenterprise, but cheap and builds trust.
   - Under the EAA, service providers must publish information on how the service meets the requirements (Annex V). Unverified here; check if the business grows past the threshold.

### Gaps
- I could not confirm axe-core's current default on the target-size rule; check the release notes.
- I could not open the WebAIM 2026 page to confirm the exact per-error percentages.
- I found no source on axe-core support inside Electron via Playwright's `_electron`. It should work because Playwright exposes a Page, but I have not verified that.
