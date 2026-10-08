# Radical Responsibility at Youtopia: plan

Working plan for an introduction to radical responsibility for the Youtopia community.
Drafted October 8, 2026 from the intake conversation with Alan. Status at the bottom.

## The brief

**The Job.** A standalone web page, "Radical Responsibility at Youtopia," written for
applicants and newcomers. It presents radical responsibility as the context Youtopia
chooses to stand in while upholding its vision ("Healthy in Mind, Body and Spirit") and
its core values, and it ends with the reader's own choice. Two optional layers build on
it and can be skipped: a 90-minute session module for presenting it live, and a video
script for Alan to record. Each layer is understandable on its own.

**The Why.** The vision document already says the house runs at mixed levels of
responsibility and that the level has to be made conscious or it defaults to the lowest
one in the room. Applicants now meet "Healthy in Mind, Body and Spirit practicing Radical
Responsibility" in outreach with nothing to click. Naming the context before someone
moves in lets both sides check resonance early, which costs less than an Accountability
Circle conversation later. It is a context and not a value because a value is one more
thing inside the game to do well at, while a context is the ground the whole game is
played on. As a fourth core value it would sit beside food and mindfulness. As the
context it sits under them.

**The Guardrails.**

- Context, not a core value, because a value competes with the other values for
  attention while a context holds them. The three core values stay as written.
- Invitation, not doctrine. No levels taught, no Possibility Management vocabulary beyond
  "context" and "gameworld," because the 2024 retreat asked for fewer buzzwords and the
  Expand the Box Day 1 facilitator note warns that responsibility turns into blame or
  burden when over-taught. Levels and maps are links for the curious, not sections.
- Say what it is not. Not fault, not shame, not "everything is my fault," because that
  misreading is the most common and the most damaging, and nobody is told they are
  responsible for harm done to them.
- The reader keeps the choice. The page ends with a choice, not a sign-up, and the wording
  mirrors the vision preamble ("this may not be the community for you"), because consent
  culture is a guiding principle and a context can only be chosen, never assigned.
- The vision document stays untouched. Any wording change goes to the house as a proposal
  through dynamic decision making, because the document belongs to the community.
- House language and house examples (the sink, the dinner, the thing left unsaid), not
  PM metaphors, because the reader has not met PM yet.
- Attribution to Possibility Management under CC BY-SA 4.0 with a link, because the
  archive and the thoughtmaps are released under it.
- Lives in this repo at `/youtopia/` (repo root, outside `bubble-map/`), so it deploys
  with the archive without becoming a bubble in the 3D map. It can move to youtopia.co
  later without rewriting.
- Mobile first, under five minutes to read, no account, no tracking, because applicants
  open it from a link on their phone.

**What Done Looks Like.**

- Two people who have never heard of Possibility Management read the page on a phone,
  each explains back in their own words what ground Youtopia chooses and what choice is
  being asked of them, and neither says "so I'm to blame for everything."
- The page is live at possibilitymanagement.xyz/youtopia/ (or youtopia.co) and the branch
  is merged.
- The vision preamble and the application form link to it (Alan's step, since both are
  community-owned documents).
- Optional layers: the session runs in 90 minutes from the page's sections with no extra
  slides; the video script reads aloud in four to six minutes.

## Shape: one page, two optional layers

```
Layer 1  The page           standalone, for applicants and newcomers
Layer 2  Session module     90 minutes, run from the page's sections
Layer 3  Video script       the page read aloud, with the house as b-roll
```

Layer 1 is the deliverable. Layers 2 and 3 reuse its words and add nothing a reader of
layer 1 needs.

## Layer 1: the page

Words: see `draft-words.md` in this folder (first draft, for Alan's edits).

Sections, in order:

1. The vision line, and the sentence that radical responsibility is not on the list but
   is the ground the list stands on.
2. Every house has a game and a ground. Plain-words version of context versus content.
   No PM terms.
3. The ground we choose. One sentence in a pull-quote. Why it is the context and not a
   fourth value.
4. What it is not. Four short lines.
5. Same sink, two grounds. The single illustration, and the one interactive moment: a
   toggle that shows the same moment from each ground. Works without JavaScript as two
   stacked paragraphs.
6. Which do you choose? The choice moment, mirroring the vision preamble.
7. Go deeper. Four links, with the CC BY-SA attribution line.

Build notes:

- One file, `youtopia/index.html`, inline CSS, one small script for the toggle, relative
  paths, no dependencies, matching the Thoughtmap Atlas conventions in this repo.
- Netlify publishes the repo root and has no catch-all redirect, so `/youtopia/` serves
  as-is. `scripts/update_map_data.py` only scans `bubble-map/`, so the page does not
  become a bubble.
- Light and dark theme, 16px side gutter, body text at 18px or larger for phone reading.
- Links: the public vision doc, Vera Luísa Franco's six-levels article, the archived
  `bubble-map/radicalresponsibility/` page, and the Atlas New Context map.

## Layer 2: session module (optional)

Ninety minutes, 6 to 12 people, one spaceholder and one timekeeper. Shape borrowed from
Alan's October 2025 micro-dojo design and the Expand the Box Day 1 breakout.

| Time | Segment |
|---|---|
| 0:00 | Arrival. Three agreements: presence (devices away), no fixing or coaching without consent, what is said here stays here. |
| 0:10 | Read the page aloud, one section per voice. |
| 0:20 | Same sink, two grounds, live: one real recent house moment, told twice. |
| 0:35 | Solo writing: "The ground I usually stand on is..." then "Here, I choose..." |
| 0:45 | Break. |
| 0:50 | Pairs: A speaks the chosen ground for three minutes, B reflects only ("I hear that you choose..."), switch. No advice. |
| 1:15 | Harvest: what changed when you spoke from choice? |
| 1:25 | Completion: one sentence each. Close. |

Facilitator notes: do not teach the levels. If blame or burden shows up, name it as a
misreading of the page, not as a failure. The body's response is data. Bring only general
learning back to the room.

## Layer 3: video script (optional)

Four to six minutes. The page's words at speaking pace run about four and a half minutes.

- Cold open on the sink, voice-over of "Same sink, two grounds."
- Alan on camera for "The ground we choose" and "Which do you choose?"
- Voice-over with house b-roll (kitchen, dinner table, a meeting circle) for the rest.
- End card: the page URL. No call to apply; the page holds the choice.

## Proposal appendix (for the house, not for this session to apply)

For consent at a house meeting, once the page exists:

- Tagline: "Healthy in Mind, Body and Spirit, practicing Radical Responsibility." Already
  used in 2026 outreach, not yet in the vision document.
- A "Youtopia 2026" paragraph under Flavor of Now, replacing the 2024 one: Youtopia has
  chosen radical responsibility as the context of the house, the ground it stands on
  while upholding the vision, the core values and the agreements. It is not a fourth
  core value. It is chosen on purpose because an unchosen level of responsibility
  defaults to the lowest one in the room. Link to the page.
- The 2024 paragraph (six levels, agreement tiers, Accountability Circle) moves to the
  House Agreements document, per the retreat's own note to keep vision and agreements
  separate.

## Review and test

1. Alan edits `draft-words.md`.
2. Two-reader test with people outside PM (the Done check above). Fix what they
   misread.
3. Build the page, preview on a phone-width viewport, screenshot.
4. Alan or the circle that owns applications signs off.
5. Merge to main; Netlify deploys. Alan links it from the vision preamble and the form.

## Open decisions for Alan

1. Domain: possibilitymanagement.xyz/youtopia/ now, youtopia.co later, or youtopia.co
   from the start.
2. Who signs off before applicants see it: Alan alone, or a circle.
3. Keep the "go deeper" links at the door, or hold them for members only, since they
   introduce PM vocabulary.
4. Whether to run the two-reader test before or after the page is built.

## Sources read for this plan

- "YOUtopia Vision History 2017-2025" (Google Doc, last content revision January 9,
  2025) and the February 2026 public copy.
- "Youtopia Visioning Retreat Notes 2024" (levels of responsibility session, house
  agreements, "make Responsibility the umbrella").
- Expand the Box 10-day course, Day 1 materials (orientation, new context, radical
  responsibility) on Drive and in `bubble-map/thoughtmaps/`.
- "Simplest Youtopia Gameworld" (October 2025) and "Ethical Gameworld Stewardship"
  (July 2025), Alan's earlier design notes.
- `bubble-map/radicalresponsibility/`, the archived Possibility Management page.
- Thoughtmap Atlas, M01 New Context.

## Status

- 2026-10-08: brief agreed with Alan (page first, applicants and newcomers, invitation
  only). Plan and first draft of the words written. Waiting on Alan's edits to the words.
