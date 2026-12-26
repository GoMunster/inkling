# Inkling roadmap

Ideas offered for Inkling that are not built yet. Tick them off (`[x]`) as they ship, and add new ones under the right heading.

## Publishing: format the book for sale (Vellum and Atticus competitor)

The full plan, KDP requirements and best practices are in [PUBLISHING-PLAN.md](PUBLISHING-PLAN.md).

- [x] Book details: subtitle, series, imprint, ISBNs, edition, description, keywords
- [x] Front matter: half title, title page, copyright page generator, dedication, epigraph, table of contents
- [x] Back matter: acknowledgments, about the author, also by, newsletter/store links
- [ ] Back matter extras: about-the-author photo, reading-group guide, cast list from story pages
- [x] Chapter types: numbered, unnumbered (prologue, epilogue), part dividers, with chapter numbering in words or digits
- [x] Book styles: chapter heading layouts, ornaments, drop caps, small caps, scene-break ornaments
- [ ] Copy and tweak a book style (own fonts, sizes and heading images)
- [x] Store-ready ebook (EPUB for Kindle, Apple Books, Kobo, Google Play, Nook): cover, landmarks, NCX, checked by EPUBCheck
- [ ] Ebook extras: embedded fonts, store-specific links (a different link list per store)
- [x] Print-ready paperback and hardcover PDFs: KDP trim sizes, gutter by page count, chapters on right-hand pages, running heads, page numbers, even page count
- [x] Spine width readout (and full cover size)
- [ ] Cover wrap builder (front, spine and back in one PDF)
- [x] Hyphenation for print (English, TeX patterns; at most two hyphens in a row, none across a page turn)
- [ ] Hyphenation for other languages, and lining up the last lines of a spread
- [ ] Print: some pages still ended with a stretched last line where a paragraph runs onto the next page (seen in 1.13.1). Likely fixed in 1.16 (pages were sometimes measured before the book font had loaded, and hyphenation now fills lines); confirm on a real book
- [ ] Print extras: roman numerals in the front matter, chapter heading images, bleed, large-print preset
- [x] Live preview: ebook devices and print spreads, and beside the writing as you type
- [x] Pre-flight check before export (cover size, empty chapters, TK/TODO, straight quotes), with a one-click typography tidy
- [ ] Special paragraphs: block quote, letter, verse, text message
- [ ] Box sets (several projects in one ebook)
- [ ] IngramSpark preset; DOCX for print
- [ ] Submission kit: query letter, synopsis and author bio templates

## Story development

- [x] Series bible: characters, places and timelines shared across books in a series
- [x] World-building: magic/technology rules with costs and limits, languages and glossaries with pronunciation, invented calendars, currencies
- [x] Map maker: upload or draw a world map, pin story pages to it, see which scenes happen where
- [x] Character arcs: goal, wound, lie and change per character across chapters, as a line chart
- [x] Pacing graph: tension, action vs reflection and scene length across the book
- [x] POV and screen-time balance: words per character and viewpoint, chapter by chapter
- [x] Subplot tracker: warns when a thread disappears for too long or never resolves
- [x] Foreshadowing log: setups linked to payoffs, unresolved setups listed

## Writing and revising

- [ ] Revision mode: filter words, weak adverbs, repeated words, long sentences, passive voice, your own pet words
- [ ] Comments in the margin, with replies and resolving
- [ ] Suggested edits and revision marks (track changes)
- [x] Split a scene at the cursor; merge a scene with the next
- [ ] Double-click to rename a scene in the binder
- [x] Paste from Word or Google Docs keeping italics and bold
- [ ] "First draft" mode that won't let you delete
- [ ] Typewriter sounds (key clacks and the carriage-return ding)
- [ ] Beta reader links: read-only copy readers can highlight and comment on, with questions and a "where readers stopped" heat map
- [ ] Editor handoff: export to Word with comments, import tracked changes back
- [ ] Readability and style report: sentence variety, dialogue tags, clichés, crutch phrases, compared with genre averages
- [ ] Personal sensitivity and consistency checklist per book
- [ ] Compare whole drafts (Draft 1 vs Draft 2) side by side
- [ ] Proofread by listening to the whole book read aloud

## Planning and structure

- [x] Scene details (POV, place, tension, plot threads) and a plot grid
- [ ] Story date for each scene
- [ ] Custom scene statuses and colour labels, with a binder filter
- [ ] Characters' ages from the timeline
- [ ] Linking timeline cards to each other
- [ ] Vertical timeline layout
- [ ] Several pictures per story page
- [ ] Character name generator
- [ ] Genre starter projects
- [ ] Project templates (save a project's structure to start new ones from)

## Import and other devices

- [x] Word (.docx) import with chapters, parts and scene breaks detected
- [ ] Scrivener import
- [ ] iPhone access: Option 1 web app + Dropbox/Drive/OneDrive; Option 2 App Store app with iCloud Drive; Option 3 Inkling accounts and a sync server
- [ ] "Make this project available on my phone" button
- [ ] Phone notes inbox (text files saved into the project folder become notes)
- [ ] Live collaboration through a hosted server, with roles (editor, beta reader)
- [ ] Export and import your settings

## Audio and other editions

- [ ] Audiobook prep: script with character voice notes and pronunciation guide, estimated finished hours, narrator brief
- [ ] Translation workspace: original and translation side by side, scene by scene
- [ ] Large-print and dyslexia-friendly editions of the formatted book

## Daily writing life

- [ ] Research clippings: save web pages, images and PDFs into the project and link them to scenes
- [ ] Dictation: speak a scene with the computer's speech recognition
- [ ] Writing retreat mode: full-screen timer and goal, no menus, summary at the end
- [ ] Accountability buddies: share streaks and goals with writing friends without sharing the book

## Easier to learn

- [x] First-launch choice: "Just let me write" / "I like to plan first" / "I have a draft to publish" / "Show me everything"
- [ ] Fewer tools on by default, with "Add more tools" in the binder
- [ ] Tidier toolbar with a "⋯ More" button; grouped ⋯ menu
- [ ] Inky tips, one at a time, when relevant
- [ ] Searchable Help page behind a "?" button
- [ ] Mini tours for timelines, maps, trees, outlines and the planner
- [x] Shorter, rewritten main tour (three steps)
- [x] Empty binder sections that explain themselves, with Hide this section
- [ ] Empty screens that explain themselves (views: corkboard, timelines, maps, story insights)
- [ ] A sample book to explore from the first screen
- [ ] Consistent tooltips and names
- [ ] "What's new" card after each update

## Customising your setup

- [x] Pin binder items to the top bar (right-click › Pin to top bar; unpin from the chip or the binder)
- [ ] Workspaces (Drafting, Planning, Editing) switched in one click
- [ ] More themes: sepia, dim night, high contrast
- [ ] Your own accent, page and desk colours; paper texture or lined paper
- [ ] Paragraph style on screen: indent or space between
- [ ] Fade everything but the current paragraph
- [ ] Justified text and hyphenation in the editor
- [ ] Cursor colour, thickness and block style
- [ ] Custom keyboard shortcuts
- [ ] Rest days that keep your streak; weekly goal option
- [x] Gentle Inky by default (naps and trips, never runs away), Classic as a choice, and an Away or revising break
- [ ] Writing reminders (desktop notifications)
- [ ] Snapshot frequency
- [ ] Quote, dash and date styles

## Inky and fun

- [ ] Pixel Inky from your Aseprite art (pixel art only now; drawn: egg, hatching, Droplet; still to draw: 17 forms, faces, props, things to wear)
- [ ] Choice of pet species
- [ ] Inky's weekly diary
- [ ] Seasons and holidays in Inky's room
- [x] Hatch a new pet when you finish a book (Inky's life: an egg per book, 19 forms that follow your care, running away after 30 days alone, the Hall of Fame)
- [ ] Prompt dice using your own characters and places
- [ ] Boss battles for dreaded scenes
- [ ] Daily first-line challenge
- [ ] Mystery achievements
- [ ] Word wars with co-writers
- [ ] Writing rooms with ambient sound (café, rain, train)
- [ ] Postcard from a character

## Seeing your book differently

- [ ] Book in the sky (chapters as constellations, scenes as stars)
- [ ] Character mood rings
- [ ] Book trailer slideshow
- [ ] Year in writing recap
- [ ] Writing stats (best hour and day, session length, words per chapter)

## Desktop and beyond

- [ ] Code signing, so the Mac app can update itself
- [ ] A website for Inkling
