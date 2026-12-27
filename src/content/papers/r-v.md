---
title: "Computing Machinery and Intelligence"
authors: ["Alan M. Turing"]
affiliations: ["University of Manchester"]
publishedDate: 1950-10-01
source: "Mind"
doi: "10.1093/mind/LIX.236.433"
sourceUrl: "https://www.courses.cs.umbc.edu/471/papers/turing.pdf"
qualId: "R-V"
tags: ["Philosophy of Mind", "Open Science"]
abstract: "Published in Mind in October 1950 (volume 59, number 236, pages 433 to 460), Alan Turing replaces the question 'Can machines think?' with an operational benchmark called the Imitation Game. Communicating exclusively through typed text, a human interrogator attempts to distinguish a machine from a human participant. Turing outlines the logical structure of stored-program digital computers, answers nine common objections (including mathematical limits, arguments from consciousness, and Lady Lovelace's claim about originality), and proposes training a minimal 'child machine' via reward and punishment instead of hand-coding adult reasoning."
qualiarasTake: "Every later dispute in this archive traces back to one deliberate choice Turing made in 1950: swapping an unmeasurable internal question ('does it think?') for an observable text game. That operational move launched modern AI evaluation. It also left open a confusion that still haunts current discussions: passing a linguistic game establishes functional mimicry while setting aside subjective experience entirely."
featured: false
---

## Abstract

In October 1950, **Alan M. Turing** opened his essay in *Mind* (volume 59, number 236, pages 433 to 460) by rejecting the standard phrasing of a philosophical dispute: *"Can machines think?"* Because both "machine" and "think" resist crisp ordinary-language definition, Turing substituted a concrete behavioral protocol called the **Imitation Game**.[^1]

Decades before modern language models existed, the paper sketched the architecture of digital computers, cataloged nine objections against machine intelligence, and outlined a learning strategy grounded in incremental training.

## I. The Imitation Game

In the opening variant of the game, a human interrogator sits in one room and exchanges typewritten messages with two hidden participants: a man (Player A) and a woman (Player B). The interrogator tries to identify each participant from text answers alone, removing physical cues such as voice or appearance.

Turing then replaces Player A with a digital computer. If an average interrogator performs no better at separating machine from human than in the original human-only pairing, Turing argues the machine satisfies an operational standard for intelligent behavior.

## II. Digital Computers and Universality

Section 4 of the paper describes digital computers through three functional parts: a **store** (memory), an **executive unit** (performing elementary operations), and a **control** (ensuring instructions execute in order). Turing points out that such discrete-state machines can simulate any other discrete-state machine given sufficient memory and time, grounding his claim about behavioral generality in mathematical universality instead of hardware resemblance to biological tissue.

## III. Nine Objections Considered

Turing systematically answers nine arguments raised against machine intelligence at mid-century:

1. **The Theological Objection:** Thinking requires an immortal soul; Turing notes that restricting divine power over what can house thought undercuts its own premise.
2. **The "Heads in the Sand" Objection:** The fear that thinking machines would be too disturbing warrants comfort instead of refutation.
3. **The Mathematical Objection:** Results such as Gödel's incompleteness theorems limit individual formal systems; Turing replies that human mathematicians have never been shown exempt from comparable limits.
4. **The Argument from Consciousness:** Quoting Geoffrey Jefferson's 1949 *Lister Oration*, critics demand felt emotion behind a sonnet. Turing argues that applying strict solipsism evenly would prevent anyone from trusting other humans' minds either.[^2]
5. **Arguments from Various Disabilities:** Claims that machines can never be kind, fall in love, or make mistakes rely on induction from primitive 1950 hardware.
6. **Lady Lovelace's Objection:** Ada Lovelace wrote that the Analytical Engine cannot "originate anything"; Turing observes that machines frequently surprise their programmers when running complex rules.
7. **Argument from Continuity in the Nervous System:** Analog neural signals can be approximated arbitrarily closely by discrete digital steps.
8. **Argument from Informality of Behavior:** Fixed rules of conduct can still yield flexible, unpredictable behavior across complex inputs.
9. **Argument from Extrasensory Perception:** Turing takes contemporary ESP claims seriously enough to propose telepathy-proof rooms inside the test setup.

## IV. Learning Machines

Instead of hand-programming every fact and habit of an adult mind, Turing proposes building a minimal **"child machine"** equipped with sparse initial structure and modifying it through education using rewards and punishments. That sketch anticipates modern reinforcement learning and large-scale pretraining far more closely than classical rule-based expert systems.

## V. Evidential Tiers: Functional, Structural, and Phenomenal

Evaluated against Qualiara's archive rubric, Turing's 1950 proposal establishes the first tier explicitly while treating the third cautiously:[^3]

| Evidential Tier | Role in Turing (1950) | Supported Claim? |
| --- | --- | --- |
| **Functional** | Text-only Imitation Game performance measured by human interrogator accuracy. | **Yes**: explicit operational benchmark. |
| **Structural** | Discrete stored-program computation simulating arbitrary state transitions. | **Partial**: formal universality established; biological equivalence left untested. |
| **Phenomenal** | Felt emotion or inner qualia behind literary or conversational output. | **No**: set aside as epistemically inaccessible from third-person tests. |

## VI. Connection to Later Entries in This Archive

Two later entries test the exact boundary Turing drew. John Searle's 1980 Chinese Room (`R-VI`) argues that passing the Imitation Game leaves semantic understanding unachieved. Seventy-six years after *Mind*, OpenAI's EIM-1 report (`R-I`) borrows Turing's 1949 sonnet remark to examine agents generating poetry for one another without human prompting.

[^1]: Alan M. Turing, "Computing Machinery and Intelligence," *Mind* 59(236), 433 to 460 (October 1950). Official DOI: `10.1093/mind/LIX.236.433`. Open university PDF hosted by UMBC.
[^2]: The same 1949 exchange between Geoffrey Jefferson and Alan Turing provides the title of Qualiara entry `R-I` (*A Sonnet for Another Machine*).
[^3]: See Qualiara's *About & Editorial Policy* page for definitions of functional, structural, and phenomenal evidential tiers.
