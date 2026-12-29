# Direct a film from the scene library

Read for a new multi-scene film or a revision described as flat, generic, slow or lacking surprise. A recipe library supplies vocabulary; this layer gives the sequence an idea, an arc and consequences.

## Concept before selection

Sketch three genuinely different concepts, each in a sentence: a physical process made visible, a contrast between two states, and a formal device such as an object followed through its life. Pick the one that best explains this particular data. Record why in `treatment.md`; don't request a choice unless the brief needs one.

For the chosen concept, name the message, the recurring visual object, the rule of its behavior, and the change the viewer will witness. Test it without captions: can the before/after still be understood? Replace the subject with an unrelated dataset: if nothing changes except labels, the concept needs more specificity. Remove a proposed scene: if the meaning and emotional arc survive intact, shorten or remove it.

A recurring object is optional. It must have a role supported by the story, not a compulsory dot touring every scene. Important words remain in their own text blocks. A visual metaphor may represent a source object or a component, but may not invent a measured causal relationship. Mark illustrative actions separately from quantitative evidence.

## Interpret the subject for its viewer

Before writing copy, answer four questions in `treatment.md`:

1. **Who is watching, and what is their part in this?** They may have taken part, benefited, paid, or be meeting the subject for the first time. Write to that person.
2. **What does the material add up to?** Group the facts by what they did for someone, in the order a person would live it, not by department or table order. Three to five groups are easier to follow than one long list.
3. **What is each fact about?** Find its object or action (a book opens, a queue clears, a seed grows) and use that as the scene's figure. If the same figure would suit every fact, it explains none of them.
4. **What should the viewer feel or do afterwards?** This decides the ending, so settle it before the opening.

Section titles can carry the story in a short sentence to the viewer ("First you found your way"), with the official name smaller beneath. Keep official names, figures and units exactly as supplied; interpretation belongs in the sentences around them. Give each figure the unit that says what was counted, and do not convert it into a surprising equivalent unless the brief asks for one.

## Open with a question in the viewer's mind

The first seconds should make someone want the next ones. A film title, organization name or agenda explains the file, not the story, and can wait for the end. Start with something small and unexplained, say one short line about it, then let the picture change what the line meant: one dot and "This is you", and then the crowd around it. The hook is a promise. The ending must return to the same object or phrase, so choose the pair together. Do not hold back a fact needed to read the data correctly.

## Shape an energy arc

Give the opening a composed first frame and a visible event. Build toward one decisive transformation; reserve the largest scale reversal or polarity change for it. Place a short quieter anticipation before that event. Let the ending answer the opening with a changed image or phrase.

In a film with many facts, attention drops in the middle. Put the decisive transformation near the halfway point or a little after it, on the fact that deserves it, and make that scene differ in more than size: polarity, duration, number entrance or how the frame is filled. A longer film can have a second, smaller peak. Everything else stays calmer so the peaks register.

Vary internal phrases rather than imposing equal scene lengths. A five-second act may contain a fast entrance, a readable two-second phrase and a short image-only action. A longer data comparison may need more time. Don't shorten factual reading to satisfy a tempo grid. Keep purposeful reading holds; don't make every other actor stop just because the copy settles.

In the treatment, record energy qualitatively (low, building, peak, release), what makes it change, and where the longest quiet interval belongs. Repeated long static intervals are a signal to inspect, not an automatic failure. Background wobble added only to pass a motion metric does not improve the film.

## Let copy and picture take turns

Budget the film's voice. Prefer a short phrase followed by an actual picture action, then its consequence. A number, label or source is evidence, not a second slogan. Long explanatory text belongs in a deliberately slower read, not in a succession of tiny captions.

Vary typography by role: whole-word entrance, grouped phrase reveal, a restrained digit roll, a line changing one word, or a limited glyph assembly. Avoid applying the same letter stagger everywhere. Complete text holds retain final kerning and loaded font weight. Do not mix slogan glyphs into data particles.

## Close on what comes next

The last lines are what people repeat, so write several versions and read each one alone, without the film.

- Say it affirmatively. A word such as *missing*, *incomplete* or *not yet* colors the whole film, even inside a hopeful sentence.
- Check it against the film. If the viewer has just watched their own story, "your story is next" contradicts it; an invitation to a new one does not.
- One thought, then at most one question. Let the statement land word by word and stay on screen while the question arrives, so the question keeps its context.
- Give the pair more time than feels necessary at the desk. It is the only passage with no figure to help it.

## Design each seam

For every boundary write the carried object or anchor, outgoing and incoming position, scale, opacity and velocity. Use one shared pose function when the same object appears on both sides. A match requires more than matching positions: if one side stops and the next starts abruptly, the seam still jerks.

For a film whose dots pass through every scene, use [seam-choreography.md](seam-choreography.md).

Use velocity continuation only when it serves the direction of the story. A calm cut is appropriate between independent claims. A macro detail can follow a real selected item; it need not become a tour of a single giant canvas. Keep camera travel out of full reading windows. Transform static actors for masks, irises and scale reveals; do not animate paint properties or geometry.

## One clock for action and sound

Put acts, text resolution times and physical parameters in a shared module. Compute a contact or arrival event from the same pose or baked physics used in the image. The audio builder imports those events. Moving a landing should therefore move its sound without editing a second timestamp.

Use `assets/project/lib/story.mjs` for threshold-based arrival and frame conversions. Distinguish quiet background contacts from accents that request attention. Don't put a fresh large reveal or loud cue into an explanation's reading interval. Keep a cue sheet with event role and time.

## Decide whether a revision is better

Compare the rendered old and new film, not their feature counts. Record an honest decision in `review-decision.md` covering: concept clarity, picture/copy exchange, rhythm, continuity, type, data truth, sound and finish. Include actual failures and fixes. Automated checks can establish bounds, timing, determinism and encoding; they cannot certify surprise or taste.

The optional `scripts/audit-video.py` measures quiet runs and motion changes from encoded frames, with declared reading/end intervals. Use it as evidence to inspect. A high activity score can mean noise; a quiet shot can be the strongest beat. Don't invent critic scores or call an automated report an independent creative review.

The bundled `examples/second-life-directed` is an implemented worked example: treatment, one identity map, selective detail, contact-derived sound, an image-led payoff and a callback ending. Its metaphor is explicitly separated from the 137-object dataset. Read its sources when adapting these mechanics, not as a universal storyboard. `examples/shared-year` shows the hook, viewer-facing section lines, peak and close described above.

## Method acknowledgment

The concept-first, continuity and picture/copy exchange discussion was informed by [Cinetic](https://github.com/Leonxlnx/cinetic), particularly its concept, copy and transition references. This ft-motion workflow and its implementation are independently authored. Cinetic is not installed or required. Keep the user's brand, data semantics and requested motion behavior ahead of any external house style.
