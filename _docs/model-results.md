---
title: The Models We Tried
description: "Every language model that has answered for OntoSage, how well it did, how long it took, and what the figures do not show."
layout: post
category: docs
permalink: /docs/model-results/
date: 2026-12-31
---

OntoSage gives a language model the lookups; the model decides which to make and writes the answer. So much
of how good an answer is, and how long it takes, depends on the model. This page records every model that has
answered for OntoSage, and why the standard one was changed on 31 December 2026.

**In short:** of four open models that fit a 24 GB graphics card, `qwen3.8:27b` gave the most good answers
to questions the system had not seen: 82 % against 52 % for `gpt-oss:20b`, the model used until then. It
takes about four times as long on open questions. `qwen3.8:27b` now answers, and `gpt-oss:20b` stands in.

To choose or connect a model, see [Choose a language model]({{ '/docs/language-models/' | relative_url }}).

## The comparison of December 2026

Four models answered the same questions, with the same OntoSage, on the same building, on the same kind of
card (RTX 4090 with 24 GB), reading up to 32,768 tokens at a time. The rule for choosing was written
down before any answer was read.

### New questions

108 messages that the system had not been tuned on, drawn at random from the questions collected in our
survey: 60 single questions and 12 conversations of four messages. The four answers to each were read side
by side in a random order and graded.

<style>
.mr-chart { margin: 18px 0 8px; font-size: 14px; }
.mr-row { display: grid; grid-template-columns: 172px 1fr; gap: 12px; align-items: center; margin: 7px 0; }
.mr-row code { white-space: nowrap; }
.mr-bar { display: flex; gap: 2px; height: 26px; }
.mr-bar span { display: flex; align-items: center; justify-content: center; font-weight: 600; font-variant-numeric: tabular-nums; }
.mr-bar span:first-child { border-radius: 0; } .mr-bar span:last-child { border-radius: 0 4px 4px 0; }
.mr-g { background: #0a7d1c; color: #fff; } .mr-p { background: #fbb315; color: #0b0b0b; } .mr-b { background: #dc3c3d; color: #fff; }
.mr-key { display: flex; gap: 18px; margin: 4px 0 10px; color: var(--os-ink-soft); }
.mr-key i { display: inline-block; width: 11px; height: 11px; border-radius: 3px; margin-right: 6px; }
@media (max-width: 560px) { .mr-row { grid-template-columns: 1fr; gap: 3px; } }
</style>
<div class="mr-chart" role="img" aria-label="Good, partly right and bad answers of 108 for four models. The same figures are in the table below.">
  <div class="mr-key"><span><i class="mr-g"></i>good</span><span><i class="mr-p"></i>partly right</span><span><i class="mr-b"></i>bad</span></div>
  <div class="mr-row"><code>qwen3.8:27b</code><div class="mr-bar"><span class="mr-g" style="flex:86" title="86 good">86</span><span class="mr-p" style="flex:14" title="14 partly right">14</span><span class="mr-b" style="flex:8" title="8 bad">8</span></div></div>
  <div class="mr-row"><code>inkling-2-mini</code><div class="mr-bar"><span class="mr-g" style="flex:76" title="76 good">76</span><span class="mr-p" style="flex:21" title="21 partly right">21</span><span class="mr-b" style="flex:11" title="11 bad">11</span></div></div>
  <div class="mr-row"><code>muse-glimmer-1.5:30b</code><div class="mr-bar"><span class="mr-g" style="flex:66" title="66 good">66</span><span class="mr-p" style="flex:12" title="12 partly right">12</span><span class="mr-b" style="flex:30" title="30 bad">30</span></div></div>
  <div class="mr-row"><code>gpt-oss:20b</code><div class="mr-bar"><span class="mr-g" style="flex:41" title="41 good">41</span><span class="mr-p" style="flex:47" title="47 partly right">47</span><span class="mr-b" style="flex:20" title="20 bad">20</span></div></div>
</div>
*Answers to 108 new messages, first grading.*

**The first grading was too hard on `gpt-oss:20b`.** It was asked again, and it and `qwen3.8:27b` were
graded a second time, in a new random order. The difference became smaller and stayed large:

| Second grading, 108 messages | Good | Partly right | Bad |
|---|---|---|---|
| `qwen3.8:27b` | 89 (82 %) | 12 | 7 |
| `gpt-oss:20b`, asked again | 56 (52 %) | 38 | 14 |

Message by message, 41 answers were good only with `qwen3.8:27b` and 8 only with `gpt-oss:20b`. A difference
of that size is very unlikely to be chance (exact paired test, p < 0.0001). That `qwen3.8:27b` also gives
fewer *bad* answers was not shown in this grading (4 against 11, p = 0.12).

**Where the gain is.** Mostly in answers that were only partly right before: 38 with `gpt-oss:20b`, 12 with
`qwen3.8:27b`. In conversations, `qwen3.8:27b` had 39 good answers of 48 and `gpt-oss:20b` 28.

### The benchmark

146 questions whose right answers are computed from the building's data, scored by a script. 131 ask for
something the building holds, and 15 for something it does not.

| | `gpt-oss:20b` | `qwen3.8:27b` | `inkling-2-mini` | `muse-glimmer-1.5:30b` |
|---|---|---|---|---|
| Right, where the building holds the answer (131) | 128 | 130 | 129 | 131 |
| Right to say that it is not held (15) | 15 | 15 | 14 | 13 |
| Figures invented | 0 | 0 | 1 | 1 |

OntoSage was developed on these questions, so every model does well and the benchmark cannot tell them
apart. It is there to show that a new model breaks nothing.

### Speed and size

| | `gpt-oss:20b` | `qwen3.8:27b` | `inkling-2-mini` | `muse-glimmer-1.5:30b` |
|---|---|---|---|---|
| Memory of the card in use | 13 GB | 21.9 GB | 21.9 GB | 20.1 GB |
| Answers written at the same time | 4 | 2 | 2 | 2 |
| Benchmark question: half of the answers within | 4.0 s | 6.9 s | 5.7 s | not measured |
| Benchmark question: nine of ten within | 8.6 s | 15.1 s | 15.6 s | not measured |
| Open question: half within, two runs | 5.3 and 4.3 s | 29.1 and 19.3 s | not measured | not measured |

Measured with one person asking, on 24 benchmark questions and 12 open ones, each asked twice.

### Each model in a sentence

- **`qwen3.8:27b`** is the best at reading what was looked up and answering all of the question. It is slow on
  open questions, and a 24 GB card serves two people at a time with it.
- **`gpt-oss:20b`** is the quickest, fits a 16 GB card, and is right to refuse when nothing is held. About half
  of its answers to new questions are good.
- **`inkling-2-mini`** (26B) came close to `qwen3.8:27b`; the comparison does not show which of the two is better.
  It invented one figure on the benchmark.
- **`muse-glimmer-1.5:30b`** stopped in 19 of its 30 bad answers at "I'll check the records" and sent that as its
  answer. OntoSage now tells a model that does this to go on. It was not measured again.

## Every model so far

The rows below cannot be compared with each other, or with the tables above. The system, the questions and
the way of scoring changed in between.

| When (2026) | Model | Ran on | What was recorded |
|---|---|---|---|
| to July | `deepseek-r1:32b` | a laptop with a 16 GB card | About 40 s for a question. Tried again in August: it is too large for the card, and 8 of 8 questions ran into the limit of 120 s |
| June and July | `gemma4:26b` | the same laptop | 82.9 % of 240 survey questions passed, 17.7 s on average, 10 past the limit. A quarter of the model lay outside the card |
| from 19 July | `gpt-oss:20b` | the same laptop | 93.3 % of the same 240 passed, 3.4 s on average, none past the limit |
| August and September | `gpt-oss:120b` | Ollama Cloud | 78.8 % passed on building 2, where `gpt-oss:20b` had 80.6 % of 237. Neither invented anything. The account's limit of calls in five hours ended the longer runs |
| to 31 December | `gpt-oss:20b` | a server with a graphics card | The model used in the study with 30 people |
| from 31 December | `qwen3.8:27b` | a server with a graphics card | The comparison above |

**Why the scores of the summer look higher.** "Passed" was decided by a script then, and meant that the
reply held data or was an honest "that is not held". It did not check whether the figure was right. The
82 % and 52 % above were given by a person, for right and complete answers.

**What we learnt about size.** A model that does not fit the graphics card is several times slower, however good it
is. Look for one that fits with room for 32,000 tokens of text beside it.

## One engine

Until January 2027 OntoSage first decided what kind of question it had been asked, and only some kinds were looked
up by the model. The others got the fixed text of an older part. In the comparison above those turns did far worse
than the rest. With the setting `ONE_ENGINE_ENABLED`, every question about the building is looked up. What stays
with the program is listed in
[Looking Things Up]({{ '/docs/lookups/' | relative_url }}#what-stays-with-the-program).

It was tried out with `qwen3.8:27b` before it was switched on. Two versions answered the same new questions, and
the answers were graded side by side without knowing which was which:

| New questions | Messages | Good before | Good after | Good only before | Good only after | p |
|---|---|---|---|---|---|---|
| The setting alone | 88 | 72 | 71 | 8 | 7 | 1.00 |
| The setting alone, on questions it changes | 17 | 13 | 15 | 1 | 3 | 0.63 |
| The setting, and the faults found until then mended | 88 | 77 | 83 | 2 | 8 | 0.11 |

**What this says.** There is no sign that it makes answers worse. The rise in the last row is not beyond chance,
and most of it comes from the mended faults: the setting changes the way of only about one question in twenty.
It was switched on because it does no harm that we could find, and because one way of answering is easier to
mend than two.

**Speed.** Half of the answers in the last set came within 12.9 s, and nine of ten within 30 s. Before, it was
13.9 s and 29 s.

**The benchmark** of 146 questions stayed where it was: 130 of 131 and 15 of 15, before and
after. The one miss is a fault of the scoring, not of the answer.

**The two example buildings** answered their own benchmark with the setting on and `qwen3.8:27b`. By the script,
92 of 95 and 90 of 92 were right, two fewer in each than in December with `gpt-oss:20b`. Nothing was invented.
Read by a person, one of the answers that did not pass was wrong: a question about whom to contact was taken for
an order for a report. That fault is mended.

The record is in the repository:
[`tasks/ONE_ENGINE_2027-01-01.md`](https://github.com/suhasdevmane/OntoSage/blob/development/tasks/ONE_ENGINE_2027-01-01.md).

## What these figures do not show

- One person graded, and that person develops OntoSage. The answers did not carry the model's name, but the
  style of `qwen3.8:27b` can be recognised.
- One building was asked about. It was closed for a holiday, and part of its readings are generated.
- OntoSage's instructions and limits were tuned with `gpt-oss:20b`.
- `inkling-2-mini` and `muse-glimmer-1.5:30b` were graded once only.
- Nothing was measured with many people asking at the same time.
- New questions were asked of one building only. The two example buildings answered the benchmark, which OntoSage
  was developed on.
- No model of a paid service has been compared.

The record with every figure is in the repository:
[`tasks/MODEL_COMPARISON_2026-12-31.md`](https://github.com/suhasdevmane/OntoSage/blob/development/tasks/MODEL_COMPARISON_2026-12-31.md).

## Try another one

A model you have access to can be tried in a few minutes: add it on
[AI & Models]({{ '/docs/language-models/' | relative_url }}#add-a-model), press **Try it**, change to it, and ask
the questions people in your building ask. Look at three things: does the answer name the room or record it
is about, does it answer everything that was asked, and does it say so when your building does not hold
something.
