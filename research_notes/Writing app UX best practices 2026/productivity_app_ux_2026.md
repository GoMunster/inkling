# UI/UX best practices for feature-rich productivity and creative apps (2025–2026)

Method note: these notes come from web search results, about 20 tool calls. Direct fetches of nngroup.com and linear.app failed because this session's network does not allow those hosts. So the NN/g and Linear claims below rest on search-result excerpts of those pages, not on reading the full pages. Many onboarding numbers come from vendor blogs (Chameleon, Userpilot, UserGuiding). Those vendors sell onboarding tools, so treat their numbers as directional.

## 1. Progressive disclosure and managing feature bloat

### Takeaway
The settled principle is to show the few things most people need first and defer the rest to a secondary level, with a clear way to get there. Leading apps do this with off-by-default modules (Obsidian core plugins), intent questions at sign-up (Notion), and a visual hierarchy that lets navigation fade back behind the work (Linear 2026). Usage data, not guesswork, should decide what counts as "primary".

### Cited Findings
- NN/g defines progressive disclosure as deferring secondary options to a subsidiary screen, which focuses attention on the primary options. It says this improves 3 of usability's 5 components: learnability, efficiency and error rate. Note: the core article dates from 2006 but is still cited as current — [NN/g](https://nngroup.com/articles/progressive-disclosure/); [NN/g video](https://www.nngroup.com/videos/progressive-disclosure/)
- NN/g names two things to get right: the split between initial and secondary features, and making it obvious how users move between levels. Very rare options can go to a tertiary level, and multiple levels are fine — [NN/g](https://nngroup.com/articles/progressive-disclosure/)
- NN/g recommends instrumenting applications to record how often each feature is used, and using that to validate the primary/secondary split — [NN/g](https://nngroup.com/articles/progressive-disclosure/)
- NN/g lists three strategies for managing visual complexity in applications: predictable places, a clear visual hierarchy, and progressive disclosure — [NN/g video](https://www.nngroup.com/videos/managing-visual-complexity/)
- Obsidian ships "core plugins", official features inside the app that each have an on/off switch in Settings. Its help pages say "some are enabled by default; others you enable when you need them." Anything beyond them is a community plugin — [Obsidian Help: Core plugins](https://obsidian.md/help/Plugins/Core+plugins); [Obsidian Help: Settings](https://obsidian.md/help/User+interface/Settings)
- MacStories notes that many "obvious" Obsidian features are actually core plugins you can switch off. A Yahoo piece argues that people who stay with core features miss less than they expect. Both are opinion pieces — [MacStories](https://www.macstories.net/?p=67500); [Yahoo Tech](https://tech.yahoo.com/apps/articles/reason-obsidian-works-better-without-171611617.html)
- Linear's March 12, 2026 UI refresh is framed as "a calmer, more consistent interface". Its principle is that not every element should weigh the same: task-central parts stay prominent, while those that "support orientation and navigation should recede". The team softened separators and used fewer borders, while "keeping the product's dense information intact". This follows an earlier noise-cutting redesign in 2024 (tabs, headers, filters, panels) — [Linear changelog 2026-03-12](https://linear.app/changelog/2026-03-12-ui-refresh); [Linear: Behind the latest design refresh](https://linear.app/now/behind-the-latest-design-refresh); [Linear 2024 redesign](https://linear.app/blog/how-we-redesigned-the-linear-ui)
- Shortcut (a project tool) published a similar "calmer, clearer, faster" redesign. This suggests "calm" is an industry-wide direction, not only a Linear one — [Shortcut blog](https://shortcut.com/blog/designing-a-calmer-clearer-faster-shortcut)
- Notion opens with setup questions instead of a blank workspace. Accounts differ on the wording ("What will you use Notion for", or "How do you want to use Notion?" with Work/Personal/School). The answer shapes which templates and starter workflows appear, and an older Appcues review describes a personalized pick of 5 templates. Featured templates and guides only appear after the first usable page exists — [Onboardme Substack](https://onboardme.substack.com/p/how-notion-solved-the-blank-page-product-strategy-deepdive); [Supademo](https://supademo.com/user-flow-examples/notion); [Appcues GoodUX](https://goodux.appcues.com/blog/notions-lightweight-onboarding)

### Inferences
- For a novel app with many modules (story bible, timelines, maps, relationship maps, family trees, publishing, pet, planner), the Obsidian pattern fits well: features ship built in and are switched on per project. A first-launch "What are you writing / how do you work?" question (plotter vs pantser, first draft vs publishing-ready) could set which modules start on, as Notion does.
- Linear's "navigation recedes, work stays prominent" is the right model for a manuscript editor. The binder and inspector chrome should be lower contrast than the page.
- Turning on usage counting (even local, privacy-respecting counts) would let the designer move rarely used features to a secondary level based on evidence.

### Gaps
- I found no primary-source statements from Figma, Craft, Arc, Things or Bear on how they limit features. Bear and Things are often cited as "start simple" examples, but I found no citable source in this pass.
- I could not read the full NN/g pages (host blocked), so newer NN/g updates may exist.

## 2. Onboarding in 2026: first-run choices, tours vs learn-by-doing, checklists, time to value

### Takeaway
Short, skippable, contextual guidance beats long tours. Completion drops sharply after about 4–5 steps. Activation sits around 37% on average, and checklist completion around 19%, so most users never finish formal onboarding. Learning by doing on real or sample content, plus personalized starting points, is the dominant 2026 approach.

### Cited Findings
- NN/g's research on deck-of-cards tutorials (swipe-through intro screens) found they did not improve task performance. NN/g cites Chase's short, fully skippable flow as a good example. This research is about mobile but is widely applied in general — [NN/g: Mobile app onboarding](https://www.nngroup.com/articles/mobile-app-onboarding/)
- Apple's HIG says a tutorial should come with a way to skip it — [Apple HIG: Onboarding](https://developer-rno.apple.com/design/human-interface-guidelines/patterns/onboarding)
- The UI-patterns "playthrough" pattern says to let users learn by doing, warns against too much hand-holding, and says users should at least be able to skip — [ui-patterns.com](https://ui-patterns.com/patterns/playthrough)
- Chameleon product tour benchmarks over the years (methods vary, so treat as directional):
  - 2019: average completion 61%, attention drops sharply after 4 steps — [Chameleon 2019 PDF](https://www.chameleon.io/assets/chameleon-product-tour-benchmarks-report-2019.pdf)
  - 2023 report: average 30% for all tours; four-step tours completed most often — [Chameleon 2023](https://www.chameleon.io/benchmark-report-2023)
  - 2024 report: average 33.5%; five-step tours fall to 21.6% — [Chameleon 2024](https://www.chameleon.io/benchmark-report-24)
  - 2025 report (via a summary): 3-step tours 72%, 4-step 74%, 7+ steps 16% — [Chameleon benchmark report](https://chameleon.io/benchmark-report); [Chameleon blog](https://www.chameleon.io/blog/mastering-product-tours)
- UserGuiding's 2026 benchmark (974 tours, stricter counting of one start per user per day) gives a median completion of 19.5% of starts. Tours of 4–6 steps had a median of 22.5%, and 7+ steps 13.7% — [UserGuiding onboarding statistics](https://userguiding.com/blog/onboarding-statistics/)
- Userpilot 2025 SaaS Product Metrics Benchmark: average activation 37.5% (62 companies; median about 37%), with a range of 5% to 54.8% by industry. Average time to value is about 1.5 days, but its own pages disagree (1 day 1 h 54 min vs 1 day 12 h 23 min). Average onboarding checklist completion is 19.2% — [Userpilot activation benchmark](https://userpilot.com/blog/activation-rate-benchmark/); [Userpilot TTV](https://userpilot.com/blog/time-to-value); [Userpilot onboarding benchmarks](https://userpilot.com/blog/saas-onboarding-benchmarks/)
- Notion's approach (see Q1) is personalized templates from intent questions, then more templates and guides only after first value — [Supademo](https://supademo.com/user-flow-examples/notion)

### Inferences
- A writing app's tour should be 3–4 steps at most, skippable, and shown once (Inkling already has a once-per-device `TOUR`; check its length against this). Show other help in context the first time a feature is opened.
- "Time to first value" for a novelist means typing the first words in a chapter, or importing a manuscript. The first screen should get there in one click: blank project, import from Word, or open a sample.
- A sample project, such as a short public-domain story with filled-in characters, timeline and map, lets people learn by doing without a tour. This is my inference; I found no direct benchmark comparing sample projects with an empty start.
- Since checklist completion averages about 19%, a checklist should be optional and fun (it could tie into the pet's achievements), not a gate.

### Gaps
- I found no rigorous, independent (non-vendor) study comparing templates vs empty start vs sample project for creative tools.
- No Pendo or Appcues 2025–26 benchmark figures were retrieved in this pass.

## 3. Navigation and information architecture

### Takeaway
Keyboard-first navigation is now an expected layer on top of visible navigation: a command palette (Ctrl/Cmd+K), a quick switcher with recents first, and shortcuts shown next to commands. It must stay discoverable, never be the only way in, and have designed empty and no-result states.

### Cited Findings
- VS Code's command palette guidelines: use clear, consistent names, group related commands, avoid emoji in command names, add shortcuts where appropriate, and don't overwrite existing ones — [VS Code UX guidelines](https://code.visualstudio.com/api/ux-guidelines/command-palette)
- Superhuman says the best command bars show the keyboard shortcut for each action, so users learn them over time — [Superhuman blog](https://blog.superhuman.com/how-to-build-a-remarkable-command-palette/)
- Pattern guidance for palettes:
  - It must work fully by keyboard, with logical focus order and a visible focus ring at high zoom.
  - An empty palette should suggest recents and common actions.
  - A search with no match should explain and offer a next step, never a dead end.
  - Show recent items first when repeat use matters.
  - Add synonyms and fuzzy matching.
  - In nested flows, the first Escape should back out one level and the second should close.
  — [uxpatterns.dev via skills.sh](https://skills.sh/thedaviddias/ux-patterns-for-developers/command-palette); [get-design-done benchmark spec](https://cdn.jsdelivr.net/npm/@hegemonart/get-design-done@1.60.4/reference/components/command-palette.md)
- A command palette is "a very specific UX pattern that is not yet well-known or universal", so it should complement visible navigation, not replace it — [Mobbin glossary](https://mobbin.com/glossary/command-palette); [Chameleon CMD+K pattern](https://chameleon.io/patterns/cmd-k-search)
- Retool's write-up on designing its command palette is another practitioner source — [Retool](https://retool.com/blog/designing-the-command-palette)
- NN/g's "predictable places" strategy (Q1) applies: put persistent navigation in the same place on every screen — [NN/g video](https://www.nngroup.com/videos/managing-visual-complexity/)

### Inferences
- Inkling already has Ctrl+K search, a Ctrl+P quick switcher and back/forward. The 2026 standard would merge these, or make each discoverable from the other. It would also let the palette run commands ("Export EPUB", "Start focus timer", "New character"), show each command's shortcut, and list recents when empty.
- With very many views (story insights, continuity, preview, book details, world), a searchable "everything" palette does more to manage complexity than adding sidebar items.

### Gaps
- I found no NN/g or Baymard quantitative study on command-palette adoption rates.
- Tabs and split views: no 2025–26 primary guidance was retrieved. Arc and VS Code are the usual reference points, but nothing here is cited.

## 4. Empty states, microcopy, naming consistency, "What's new"

### Takeaway
Empty states are onboarding moments. They should say what this area is, why it is empty and the first step to take, and never look broken. "What's new" should appear once after an update, at a calm moment, only for significant changes, and always have a persistent changelog to go back to.

### Cited Findings
- NN/g: empty states are chances to communicate system status, increase learnability and give direct paths to key tasks. In complex applications not yet configured by the user they are common during onboarding. Totally empty states cause confusion about whether the system is working, and a "no items" message shown during long processing is worse — [NN/g: Empty state interface design](https://nngroup.com/articles/empty-state-interface-design); [NN/g video: 3 guidelines](https://www.nngroup.com/videos/empty-states-in-application-design-guidelines/)
- Design systems agree. Dynatrace: explain why content isn't shown and how to get some. Unity: use empty states to show the first steps for a new feature, and don't use them for errors — [Dynatrace](https://developer.dynatrace.com/design/components/content/EmptyState/usage/); [Unity Foundations](https://www.foundations.unity.com/patterns/empty-states)
- Adobe Spectrum has a dedicated guide on writing onboarding copy — [Adobe Spectrum: Writing for onboarding](https://spectrum.adobe.com/page/writing-for-onboarding)
- "What's new" timing: show it after an update, never on a fresh install, never on every launch — [SwiftUI what's-new tutorial](https://feedback.alpineclubofcanada.ca/swiftui-whats-new-screen)
- "What's new" anti-patterns: a mandatory modal on every login, popups that come back after dismissal, and updates that steal focus mid-flow. Pair a changelog page with a consistent in-app entry point — [SaaSUI changelog patterns](https://www.saasui.design/blog/saas-changelog-product-updates-ux-patterns)
- Userpilot: ask whether a modal is needed at all, and use smaller embedded patterns when possible. Chameleon: batch minor improvements into a "What's New" launcher, and give major features their own announcement — [Userpilot](https://userpilot.com/blog/new-feature-announcement-guide/); [Chameleon](https://www.chameleon.io/blog/product-updates)
- Show the modal at a natural pause (after login, when idle), never during a critical task — [Userpilot: product updates](https://userpilot.com/blog/how-to-announce-product-updates/)
- A review praises Notion's full-page update modal because it appears at a non-active time and its GIFs double as teaching, while noting it is still disruptive — [Userpilot UI updates](https://userpilot.com/blog/?p=14370)
- Appcues has a guide to matching the UI pattern to the size of the update — [Appcues](https://appcues.com/blog/choosing-the-right-ui-pattern-for-your-product-update)

### Inferences
- For writers, "What's new" must never interrupt a writing session. Show it on the project screen or as a small dot or badge in the menu, not over the manuscript.
- Every empty binder section (no characters, no timelines, no maps) should explain the section's use in one line and offer "Add first…". It could also offer "Hide this section" (Inkling's `OPT_SECS` toggles), which joins empty states to progressive disclosure.
- Naming consistency: user-renamable section labels (Inkling's `LP`/`LS`) must flow into tooltips, menus and the palette. Otherwise the vocabulary splits.

### Gaps
- I found no 2025–26 quantitative data on the effect of "What's new" modals.
- Tooltip guidance specific to 2026 was not retrieved. Standard guidance (tooltips as a supplement, not for essential information) is general knowledge, not cited here.

## 5. Visual design trends 2026: calm, density, typography, dark mode, motion, native feel

### Takeaway
The 2025–26 direction is "calm": content first, lower-contrast chrome, fewer borders, and visual weight reserved for the work. Apple's Liquid Glass (2025) moves controls onto a floating layer above content. Reduced-motion support is an accessibility baseline. Electron apps are judged harshly when they feel sluggish or platform-generic, and the best answer is performance and platform polish.

### Cited Findings
- Linear 2026: calmer interface, softer separators, navigation recedes, density kept — [Linear changelog](https://linear.app/changelog/2026-03-12-ui-refresh)
- Apple (June 2025) introduced Liquid Glass, a translucent material that forms "a distinct functional layer" above apps to "bring greater focus to content". On the Mac, toolbars and sidebars float as glass over the window's content. Windows get larger, concentric corners (with a warning that they can clip content near edges). The material adapts to the brightness of the content behind it — [Apple Newsroom](https://www.apple.com/bg/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/); [WWDC25 session 310](https://developer.apple.com/videos/play/wwdc2025/310/)
- WCAG 2.3.3 (AAA): animation started by an interaction must be possible to disable unless it is essential. The sufficient technique C39 is the CSS `prefers-reduced-motion` query, which the OS reduce-motion setting drives (Windows 11 "Animation effects", macOS Reduce motion). An in-app toggle is also recommended as a complement — [W3C Understanding 2.3.3](https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions); [W3C C39](https://www.w3.org/WAI/WCAG22/Techniques/css/C39.html); [MDN](https://developer.mozilla.org/en-us/docs/Web/CSS/Guides/Media_queries/Using_for_accessibility); [Drupal issue](https://www.drupal.org/node/2928103)
- Criticism of Electron:
  - Mike Tsai's April 2025 roundup: Electron apps behave the same on Mac as on Windows and Linux, and some feel "squishy" with slow drawing — [mjtsai.com](https://mjtsai.com/blog/2025/04/25/is-electron-really-that-bad)
  - Gruber (July 2026) on Claude's Mac app: "slow, buggy, and bloated". He argues Electron makes an app feel equally wrong on every platform — [Daring Fireball](https://daringfireball.net/2026/07/claudes_criminally_bad_mac_app_is_an_inside_job)
  - Tonsky on the "fall of native" — [tonsky.me](https://tonsky.me/blog/fall-of-native/)
- Electron counterpoints: VS Code shows Electron can feel good, and the gap is usually optimization effort. Matching system font sizes and platform conventions narrows the "web feel" — [DEV: billion-dollar Electron](https://dev.to/maniishbhusal/why-billion-dollar-companies-ship-electron-apps-and-why-developers-hate-it-3pd3); [DEV: making Electron feel native on Mac](https://dev.to/vadimdemedes/making-electron-apps-feel-native-on-mac-52e8)

### Inferences
- For Inkling's Electron build: native menus (already present), platform shortcuts (⌘ vs Ctrl), system dark mode by default, honouring OS reduce-motion for confetti and the pet's animations (the `LOOK.confetti` toggle exists; tying it to `prefers-reduced-motion` by default would meet C39), fast startup and no jank while typing. These do more for "feels native" than visual mimicry.
- A writing app's "calm" means a quiet page and quiet chrome. Gamification (pet, confetti, cheers) should be easy to tone down. Inkling's `petTalk` quiet/off already fits.
- Density options (comfortable/compact) are common in pro tools, but I found no 2026 primary source on them in this pass (see Gaps).

### Gaps
- No 2026 Microsoft Fluent guidance was retrieved.
- No source for typography trends specific to 2026 (variable fonts, reading-size defaults) was retrieved.
- No data on dark-mode usage share was found.

## 6. Performance perception and reliability signals

### Takeaway
Typing latency is perceptible from about 20–100 ms and hurts performance as it rises. Interface responses should stay under about 400 ms (Doherty threshold), with progress feedback beyond that. Local-first ideals ("no spinners", network optional, the user owns the data) set user expectations of trust. For a manuscript app, visible save/sync status and backups are the reliability signals that matter.

### Cited Findings
- Doherty threshold: productivity soars when computer and user interact at under 400 ms, so neither waits on the other. It comes from Doherty & Thadani, IBM Systems Journal 1982, which replaced an older 2-second standard. Use progress feedback when you can't meet it. For waits over about 10 s, NN/g advises showing when the task will finish — [Laws of UX](https://lawsofux.com/doherty-threshold/); [UXtweak](https://blog.uxtweak.com/doherty-threshold/)
- Text input latency: a University of Regensburg study (2024, 31 participants re-typing and correcting texts) notes that people can perceive feedback latency from 20 to 100 ms, and that performance drops noticeably as latency rises. I could not confirm the paper's exact thresholds — [Regensburg HCI](https://hci.uni-regensburg.de/publications/effects_of_text_input_latency_on_performance_and_task_load_2024); [PDF](https://epub.uni-regensburg.de/55007/1/text-input-latency.pdf)
- Ink & Switch: they know of no study of the least noticeable end-to-end typing latency, and use a ~70 ms just-noticeable difference for touch taps as a rough reference — [Ink & Switch: Slow software](https://inkandswitch.com/slow-software/)
- Dan Luu: computers from the 70s and 80s had 30–50 ms keypress-to-screen latency out of the box. Pavel Fatin measured editors ranging from a few ms to hundreds of ms — [danluu.com: keyboard latency](https://danluu.com/keyboard-latency/); [danluu.com: term latency](https://danluu.com/term-latency/)
- Grammarly's engineering blog describes its work on reducing text input lag (an industry example of treating typing latency as a key metric) — [Grammarly engineering](https://www.grammarly.com/blog/engineering/reducing-text-input-lag/)
- Local-first software (Ink & Switch, 2019) has seven ideals: "No spinners: your work at your fingertips", work not trapped on one device, the network is optional, seamless collaboration, longevity, privacy, and the user's ultimate ownership and control — [Ink & Switch](https://inkandswitch.com/local-first/). A Smashing Magazine piece (May 2026) covers local-first web architecture — [Smashing](https://smashingmagazine.com/2026/05/architecture-local-first-web-development/)

### Inferences
- Budgets for a writing app: keypress-to-glyph well under 50 ms (16 ms ideal), including on 100k+ word books. Inkling's name-link re-rendering and pet "peek" analysis must stay off the typing path. View switches should stay under 400 ms.
- Reliability signals writers expect: a calm "Saved" or "All changes saved" indicator (not a spinner), the last backup time, a visible sync or conflict status for shared projects (Inkling has presence chips and merge snapshots), and an obvious path to restore (snapshots, Trash). These follow from "no spinners" and user ownership, but I found no study that measures them directly.

### Gaps
- No source specifically on autosave or sync-status indicator UX (for example Google Docs "Saved to Drive" vs a spinner) was found in this pass.
- No 2025–26 data on startup-time expectations for desktop apps was found.

## 7. AI-era UI patterns (brief)

### Takeaway
Current guidance: let users trigger AI explicitly in context, keep it close to what it acts on, and always give a clear way to turn AI features off. For creative writers, who are often wary of AI, opt-in and visible control matter even more.

### Cited Findings
- web.dev (Google): people vary in how they feel about AI and some find it intrusive or annoying, so "provide a clear path to disable these features". Prefer "constrained" AI that the user triggers over background AI, especially with several AI features, for a stronger sense of intent and agency — [web.dev: Design AI user experiences](https://web.dev/learn/ai/ux-patterns)
- LogRocket: placement trades discoverability against interruption. Keep AI close to what it acts on ("task proximity"). A toolbar placement implies whole-document scope, while selection-level actions belong inline. Put occasional features in a menu or behind a shortcut — [LogRocket](https://blog.logrocket.com/ux-design/ai-ui-placement/)
- SAP's design system documents docked or minimized AI panels and an inline "magic" button that runs a predefined prompt. This is design-system guidance, not research — [SAP BTP: AI placement](https://www.sap.com/design-system/btp/patterns/generative-ai/ai-placement/usage)

### Inferences
- Inkling has no generative AI, and its "Inky reads over your shoulder" is local heuristics. For many novelists "no AI writes your words, nothing leaves your computer" could be a selling point. If AI is added, make it off by default, triggered per selection, and clearly labelled.

### Gaps
- No NN/g 2025–26 AI article was retrieved (host blocked).
- No survey data on how writers feel about AI in writing tools was gathered in this pass.
