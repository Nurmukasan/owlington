# Writing Owl FM listening tests to the real IELTS standard

Every broadcast in `src/pages/student/listening/tests/` (and the four in `practice-data.ts`) follows these rules.
`node scripts/check-listening.mjs` enforces the measurable ones; the rest are checked by reading.

## The paper never copies the recording

- **Paraphrase every question.** The notes, sentences, table cells, flow-chart boxes, question stems and options use
  different words from the speaker. "Roman window glass was thick and ___" must not sit over "Roman window glass was
  thick and cloudy"; write "the Romans' windows let in light but were not ___ (transparent)", and have the lecturer say
  "you couldn't really see through it — it was cloudy".
- Only the **answer itself** is heard word for word (gap answers must be exact words from the recording).
- Part 1 forms may keep plain labels (Name, Address, Date of arrival) — that is how real forms look — but notes in
  Part 1 are paraphrased like everywhere else.
- Multiple-choice options are paraphrases. The correct option never repeats the speaker's key words; a wrong option
  often does (that is the trap).

## Nobody helps the candidate

- **The answer is said once.** No echoing ("Ten nights? Fine."), no read-backs of numbers, no "So that's the
  campsite, great."
- **No warnings.** Speakers don't announce "the important thing is…", "the answer is…", "the key word here is…".
  Ordinary signposting of a talk is fine (*Moving on to…*, *Another factor…*), but it never points at a specific gap.
- **Distractors are natural.** The wrong detail is mentioned first or second, and the correction comes in ordinary
  speech, sometimes a sentence or two later, sometimes from the other speaker:
  - self-correction: *"the 15th — no, hang on, that's a Sunday, so the 16th"*;
  - changed plans: *"we'd thought about the coach, but…"* (with the reason, not a signal word right before the answer);
  - every multiple-choice option is mentioned or alluded to; two of them are rejected or turn out not to fit.
- Answers in a block are spread out: there is talk between them that answers nothing.

## Length, pace and difficulty

- Each part runs about **650–900 words** of speech (a real part is 5–7 minutes). Focused sets with fewer questions
  can be shorter, but not below 450 words.
- Difficulty rises through the paper: Part 1 everyday and concrete; Part 2 one speaker, more information per sentence;
  Part 3 two or three people who interrupt, agree and change their minds; Part 4 an academic lecture with no breaks,
  dense notes and less common vocabulary.
- Spelling in Part 1: names and street names are spelt letter by letter; double letters are "double L". Numbers are
  read in natural groups. Each is said **once**.
- Accents vary (British, Australian, New Zealand, Irish, North American, South African).
- Answers keep the order of the questions.

## Voice

- Write speech, not prose: contractions, fillers (*right, well, actually, I mean*), hesitations, overlapping turns in
  Part 3, but never so much filler that the information gets lost.
- `display || spoken` lines give the voice the spoken form of numbers, prices and spellings.
