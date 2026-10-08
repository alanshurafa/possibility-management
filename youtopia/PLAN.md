# Radical Responsibility at Youtopia: plan

Working plan for an introduction to radical responsibility for the Youtopia community.
Drafted October 8, 2026 from the intake conversation with Alan, then revised the same day
after a co-evolution round (Astra, meaning Codex, as critic; Claude adjudicating). The
record of that round is near the bottom. Status at the end.

## The brief

**The Job.** A standalone web page, "Radical Responsibility at Youtopia," written for
applicants and newcomers. It presents radical responsibility as the context Youtopia
stands in while upholding its vision ("Healthy in Mind, Body and Spirit") and its core
values, and it ends with the reader's own choice. Two optional layers build on it and can
be skipped: a 90-minute session module for presenting it live, and a video script for
Alan to record. Each layer is understandable on its own.

**The Why.** The vision document already says the house runs at mixed levels of
responsibility and that the level has to be made conscious or it defaults to the lowest
one in the room. Applicants now meet "Healthy in Mind, Body and Spirit practicing Radical
Responsibility" in outreach with nothing to click. Naming the context before someone
moves in lets both sides check resonance early, which is easier than discovering a
mismatch after move-in. It is a context and not a value because a value is one more
thing inside the game to do well at, while a context is the ground the whole game is
played on. As a fourth core value it would sit beside food and mindfulness. As the
context it sits under them.

**The Guardrails.**

- Context, not a core value, because a value competes with the other values for
  attention while a context holds them. The three core values stay as written.
- Invitation, not doctrine. No levels taught, no Possibility Management vocabulary beyond
  "context" and, only if useful, "gameworld," because the 2024 retreat asked for fewer
  buzzwords and the Expand the Box Day 1 facilitator note warns that responsibility turns
  into blame or burden when over-taught. Levels and maps are links for the curious,
  introduced as material with its own vocabulary, not sections.
- Say what it is not. Not fault, not shame, not compulsory caretaking, not acceptance of
  harm. Responsibility for causing harm stays with the person who caused it, because
  "everything is my fault" is the most common misreading and the most damaging one.
- The reader keeps the choice. The page ends with a choice, not a sign-up, with room for
  yes, no, and "drawn but unsure," and its wording mirrors the vision preamble ("this may
  not be the community for you"), because consent culture is a guiding principle and a
  context can only be chosen, never assigned. The page promises nothing on behalf of
  other people (no "nobody will think less of you") and does not decide applications.
- Name the power dynamic in one line. The house also chooses, through its own process,
  and the author of the page holds the housing decision, because an invitation from a
  house with a room to fill can read as a requirement.
- House voice by default, with a documented switch. The page says "Youtopia chooses"
  because the community tasked Alan with this and the 2024 vision document commits the
  house to making its level of responsibility conscious. If the house has not consented
  to radical responsibility as its context, three lines flip to "proposing" (listed in
  the draft's notes), because the page must not claim a decision the house has not made.
- The vision document stays untouched. Any wording change goes to the house as a topic
  for dynamic decision making, in the house's own words, because the document belongs to
  the community and should not carry prose drafted by an AI agent.
- House language and house examples (the sink, the dinner, the thing left unsaid), not
  PM metaphors, because the reader has not met PM yet.
- Attribution to Possibility Management under CC BY-SA 4.0 with a link, scoped to the
  archived PM material, because that is what the repo license covers.
- Accessible: WCAG AA contrast, semantic headings, a toggle that works by keyboard and
  screen reader and falls back to two stacked paragraphs without JavaScript, because a
  page about inclusion that excludes readers undercuts itself.
- Lives in this repo at `/youtopia/` (repo root, outside `bubble-map/`), so it deploys
  with the archive without becoming a bubble in the 3D map. It can move to youtopia.co
  later without rewriting. Merging to main publishes it, because Netlify deploys main.
- Mobile first, about five minutes to read, no account, no tracking, because applicants
  open it from a link on their phone.

**What Done Looks Like.**

- Two people who have never heard of Possibility Management read the built page on a
  phone and each explains in their own words what Youtopia is inviting them to choose.
  Asked what the page would mean if they were overwhelmed, treated unfairly, or unsure
  about joining, neither answers with blame, compulsory cleanup, silence about harm, or a
  demand for certainty on the spot.
- The page is live at possibilitymanagement.xyz/youtopia/ (or youtopia.co) and the branch
  is merged, after the sign-off named in the open decisions.
- The vision preamble and the application form link to it (Alan's step, since both are
  community-owned documents).
- Optional layers, if commissioned: the session runs in 90 minutes from the page's
  sections with no extra slides; the video script reads aloud in four to six minutes in a
  timed read.

## Shape: one page, two optional layers

```
Layer 1  The page           standalone, for applicants and newcomers
Layer 2  Session module     90 minutes, run from the page's sections
Layer 3  Video script       the page adapted for speaking, with house b-roll
```

Layer 1 is the deliverable. Layers 2 and 3 reuse its words, add nothing a reader of
layer 1 needs, and get built only if Alan chooses to use them.

## Layer 1: the page

Words: see `draft-words.md` in this folder (second draft, for Alan's edits).

Sections, in order:

1. The vision line, and the sentence that radical responsibility is not on the list but
   is the ground the list stands on.
2. Every house has a game and a ground. Plain-words version of context versus content.
   No PM terms.
3. The ground we choose. The fault distinction in the line before the pull-quote, the
   pull-quote, then the "not fair" sentence with its correction attached.
4. What it is not. Four lines: fault, martyrdom, silence, the agreements.
5. Same sink, two grounds. The single illustration, and the one interactive moment: a
   toggle that shows the same moment from each ground. Works without JavaScript as two
   stacked paragraphs. Capacity ("it can wait, and I own that") stays visible in both.
6. Which do you choose? The power-dynamic line, then room for yes, flinch, and "drawn
   but unsure."
7. Go deeper. A vocabulary bridge sentence, four links, the scoped attribution line.

Build notes:

- One file, `youtopia/index.html`, inline CSS, one small script for the toggle, relative
  paths, no dependencies, matching the Thoughtmap Atlas conventions in this repo.
- Netlify publishes the repo root and has no catch-all redirect, so `/youtopia/` serves
  as-is. `scripts/update_map_data.py` only scans `bubble-map/`, so the page does not
  become a bubble. (Checked October 8, 2026.)
- Native controls with visible labels and an exposed selected state. Check keyboard
  operation, screen-reader output, and the JavaScript-off fallback.
- Light and dark theme, 16px side gutter, body text at 18px or larger for phone reading.
- Links: the public-shared vision doc (confirm anonymous access), Vera Luísa Franco's
  six-levels article, the archived `bubble-map/radicalresponsibility/` page, and the
  Atlas New Context map. Confirm every destination before publishing.

## Layer 2: session module (optional)

Ninety minutes, 6 to 12 people, one spaceholder and one timekeeper. Shape adapted from
Alan's October 2025 micro-dojo design and the Expand the Box Day 1 breakout, with the
safety changes from the co-evolution round.

| Time | Segment |
|---|---|
| 0:00 | Arrival. Agree on presence (devices away), no fixing or coaching without consent, and not repeating others' personal stories. Anyone may pass, keep their writing private, or step out. |
| 0:15 | Read the page silently or in pairs. No requirement to read aloud. |
| 0:25 | Same sink, two grounds, live: the page's own hypothetical, told twice. No real resident, no live dispute. |
| 0:40 | Solo writing: "When something here needs attention, I usually..." then "Here, I choose..." |
| 0:50 | Break. |
| 0:55 | Pairs: A speaks the chosen ground for three minutes, B reflects for two ("I hear that you choose..."), switch. Uncertainty and passing are welcome. No advice. |
| 1:15 | Harvest: what changed when you spoke from choice? General learning only, never a partner's story. |
| 1:25 | Completion: an optional sentence each. Close at 1:30. |

Spaceholder notes: do not teach the levels, and do not assess anyone's suitability for
housing. If blame or burden shows up, ask what wording or experience led there rather
than declaring a misreading. Do not interpret anyone's bodily response for them. A
concern about specific harm belongs in a house process or a support conversation, not in
the exercise.

## Layer 3: video script (optional)

Four to six minutes, confirmed by a timed read of the final script.

- Cold open on a staged sink, voice-over of "Same sink, two grounds."
- Alan on camera for "The ground we choose" and "Which do you choose?"
- Voice-over with consented house b-roll (kitchen, dinner table, a meeting circle) for
  the rest. Stage the dish; never film a resident's actual mess or an identifiable person
  without permission.
- Keep the "what it is not" lines and the "drawn but unsure" stance in the spoken script.
- End card: the page URL. No call to apply; the page holds the choice.

## Topics for the house (not for this project to apply)

Once the page exists, three things the house may want to decide through dynamic decision
making, in its own words:

- Whether the tagline "Healthy in Mind, Body and Spirit, practicing Radical
  Responsibility," already used in 2026 outreach, belongs in the vision document.
- Whether "Flavor of Now" gets a 2026 entry naming the context and linking the page.
- Whether any of the 2024 entry (six levels, agreement tiers, Accountability Circle)
  belongs in the House Agreements document instead, per the retreat's own note to keep
  vision and agreements separate. Keep what is still operative where it is.

## Review and test

1. Alan edits `draft-words.md` and settles the voice (open decision 1).
2. Build the page on this branch; private preview at phone width; check keyboard,
   contrast, screen reader, links, and the JavaScript-off fallback.
3. Two-reader test on the preview (the Done check). Fix what they misread.
4. Sign-off per open decision 2.
5. Merge to main, which publishes through Netlify. Check the live URL. Alan links it
   from the vision preamble and the application form.

## Open decisions for Alan

1. Voice: "Youtopia chooses" (house has adopted the context) or "we are proposing" (house
   has not yet consented). Default in the draft: chooses, with the three-line switch
   documented in the draft's notes.
2. Sign-off before applicants see it: Alan alone, Alan plus the circle that handles
   applications, or a house consent round. Default: Alan plus the applications circle.
3. Domain: possibilitymanagement.xyz/youtopia/ now, youtopia.co later, or youtopia.co
   from the start.
4. Keep the "go deeper" links at the door, or hold them for members only. Default: keep,
   with the bridge sentence.
5. Whether to commission the session module or the video after the page is approved.

## Co-evolution record (October 8, 2026)

Two reviewer passes over the plan and the first draft: a Claude pass (10 notes), then
Astra on gpt-6-astra (resolved most of those inline, kept or added 3), then a Claude
convergence pass. Adjudicated here with Alan's intake answers in hand.

Accepted:

- Third stance in the choice ("drawn but unsure"), from Claude, endorsed by Astra.
- "Whether or not it is fair" out of the pull-quote; the fault distinction placed before
  the quote; the "not fair" idea kept after it with its correction (both reviewers).
- "A feeling you did not ask for" removed from the heavy-things list (both).
- Capacity as a legitimate response in the sink illustration (Astra).
- Fourth "not" line pointing to the agreements, so the page's silence about consequences
  does not read as "nothing happens" (Claude's note, Astra's wording).
- No promises on behalf of others; the power-dynamic line (Claude raised, Astra
  sharpened).
- Reader test checks all the misreadings, not just blame (Claude, Astra's version).
- Accessibility and link-verification build notes (both).
- Session: staged example instead of a real house moment; longer arrival; silent or
  paired reading; passing allowed; spaceholder notes on harm and bodily responses (Astra).
- Video: staged dish, consented b-roll (both).
- Vision-document appendix reduced to topics, no drafted wording (Claude's objection,
  Astra's refinement to keep operative 2024 material in place).
- License line scoped to the archived PM material (Claude's note, Astra's caution).

Rejected, with reason:

- Astra's switch of the whole page to "proposing" voice. Alan was tasked by the
  community, and the 2024 vision document already commits the house to this direction.
  Kept as open decision 1 with the switch documented instead.
- The converged pull-quote ("I can choose how to respond, including asking for help...").
  It lost the radical scope. The adopted quote keeps "not because I caused it."
- Removal of "defaults to the lowest one in the room." It is the house's own line from
  the 2024 retreat.
- "Facilitator" for "spaceholder." The house's documents use spaceholder.
- Astra's note that the working directory was the co-evolution repo. A pipeline artifact;
  the plan lives in the archive repo.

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
  only). Plan and first draft written, then co-evolved with Astra and revised to a second
  draft. Waiting on Alan: the voice decision (open decision 1) and edits to the words.
- 2026-10-08: Alan accepted the second draft as the starting version. Facilitation guide
  (`facilitation-guide.md`) and video script (`video-script.md`) written. All three put in
  one editable Google Doc, "Radical Responsibility at Youtopia (working draft)," in Alan's
  My Drive (private). The Google Doc is now the working copy of the words; the repo files
  are the October 8 snapshot. Next: Alan edits the doc, then the web page gets built from it.
  Video recording needs Alan on camera.

