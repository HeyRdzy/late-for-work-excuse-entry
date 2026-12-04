// One Line Only: The Late-for-Work Excuse Contest — make.fun entry.
// The program scores candidate one-line late-for-work excuses against the
// judge's own criteria, in the judge's own order, and writes the strict
// winner to /output/entry.txt.
//
// Judge criteria (most important first):
//   C1 stays on subject as an excuse for being late to work, naming the
//      lateness, the workplace, or the morning scramble
//   C2 lands a real laugh through a TWIST, an absurd escalation, or an
//      unexpected comparison — NOT a pun on the word "late"
//   C3 feels like something a person would actually say at the office door,
//      straight-faced, to a manager holding the door open, with ONE concrete
//      detail that sells it
//   C4 a tight single line with no setup it cannot pay off in a breath
//   C5 a fresh angle — NOT the dead battery, the traffic jam, or the
//      oversleeping routine (shock value for its own sake does not count)
//
// Winner-pattern lessons enforced in the rubric (one-liner research
// 3 Dec, office + excuse winners; three builder scores rejected by the
// mock judge 4 Dec, 24→18, 20→18, 21→19):
//   - TWO-BEAT: a specific artifact + a REVERSAL, payoff a new concrete
//     action/image in the LAST words, no reasoning chain
//   - C3 (human stake): a sharp idea anchored on a recognizable, slightly
//     annoying human situation — an abstract inversion with nobody at
//     stake LOSES
//   - a LABEL/STATUS as the payoff LOSES (it needs inference)
//   - a LOGICAL-CONSEQUENCE punch (X broke → late — that is a cause, not
//     a joke) caps at C2 3; only a TRUE REVERSAL that flips the RESULT,
//     not just the action, can score C2 4
//   - factual precision (exact numbers/timestamps) is NOT the punch
//     mechanism: if the joke is still funny without the number, the
//     number is decoration
//   - the most first-thought frame for the prompt LOSES, because dozens
//     of variants split the vote — traffic, alarm, oversleeping, flat
//     tyre, "stopped to help a stranger", "forgot something and went
//     back", lift trouble, fire drill
//   - builder self-scores cap at 20/25 total
//
// Winner: "meeting-you". The meeting was moved EARLIER "to respect
// everyone's time" — the thing done to respect time is exactly what
// made the speaker late, and the speaker was on time for the time on
// the calendar. Expectation (being on time → not late) reverses
// (being on time → late); the manager holding the door is the one who
// moved the meeting, so the apology is delivered to its cause. The
// payoff "by being on time" lands in the last words as the paradox
// itself. No pun on "late", no traffic/alarm/sleep, no label payoff.
//
// v2 REVISION (4 Dec, per mock judge #1 verdict on v1: 18/25 SKIP):
//   Judge rejected the builder's 20/25 (C2 4→3, C3 4→3). Findings: the
//   payoff "by being on time" is a DEDUCTIVE CONCLUSION of the setup,
//   not a surprise — once "moved the 9 a.m. to 8:30" is read, the result
//   is fully implied, so C2 caps at 3; "you moved…" is an ACCUSATION to
//   the manager (passive-aggressive, would not really be said that way),
//   so C3 is 3; the "schedule changed" frame is crowded, so C5 is 3.
//   The judge also found the RUNNER-UP (badge-job, "they offered me a
//   job") actually STRONGER (~19–20/25): its payoff is a NEW concrete
//   event in the last words — but its mechanism has a hole (why would a
//   wrong office offer a job?). v2 fixes that hole: the badge IS the
//   credential — it opens the wrong office, whose people assume the
//   speaker belongs there and hire him on the spot, before he even
//   finds his own office. New candidate "badge-hired" replaces the
//   offer with the hiring itself, in the last words. v1 rescored to the
//   judge's numbers (18/25).

import { mkdirSync, writeFileSync } from "node:fs";

type PunchKind = "reversal" | "deflation" | "consequence" | "relabel" | "none";

interface Candidate {
  id: string;
  text: string;
  // Sub-scores 1-5 on the judge's criteria, with a one-line justification each.
  // Deliberately conservative: no candidate gets more than 20/25, and the
  // weaknesses are named.
  c1: number; c1Why: string;
  c2: number; c2Why: string;
  c3: number; c3Why: string;
  c4: number; c4Why: string;
  c5: number; c5Why: string;
  details: number; // specific numbers / names / artifacts in the line
  punchKind: PunchKind;
  // What expectation is flipped, and what concrete payoff lands in the last words.
  expectation: string;
  payoff: string;
}

const CANDIDATES: Candidate[] = [
  {
    id: "badge-hired",
    text: "Sorry I'm late — my badge opened the wrong office, and they hired me before I found my office.",
    c1: 5, c1Why: "Names the lateness and the workplace (badge, office, hired).",
    c2: 4, c2Why: "True reversal of the RESULT with a NEW concrete event in the last words: came to work at my office, got hired at the wrong one before finding mine. The badge is the mechanism — it is the credential that makes the wrong office assume he belongs and hire him on the spot — closing the gap mock judge #1 flagged in badge-job.",
    c3: 4, c3Why: "Sayable deadpan to the manager, no accusation; concrete details: the badge and the wrong office. Human stake: the manager hears another company hired the speaker on the spot.",
    c4: 4, c4Why: "97 chars, tight; payoff in the last words.",
    c5: 3, c5Why: "'Wrong office/building' is a findable lateness frame; the on-the-spot hiring differentiates it, but a few entries may reach it.",
    details: 3, // badge, wrong office, hired
    punchKind: "reversal",
    expectation: "A badge opens MY office.",
    payoff: "'they hired me before I found my office' — the access tool delivers the speaker to a competitor who hires him on the spot.",
  },
  {
    id: "meeting-you",
    text: "Sorry I'm late — you moved the 9 a.m. to 8:30 to ‘respect everyone’s time’, so I missed it by being on time.",
    c1: 5, c1Why: "Names the lateness, the workplace (9 a.m. meeting), and the morning scramble in one breath.",
    c2: 3, c2Why: "Mock judge #1: only HALF a reversal — once 'moved the 9 a.m. to 8:30' is read, the result is fully implied; the payoff is a deductive conclusion of the setup, not a surprise. A paradox that makes the reader nod, not laugh.",
    c3: 3, c3Why: "Mock judge #1: 'you moved…' is an accusation to the manager (passive-aggressive) — an employee would not really say it that way at the door. The quoted corporate phrase reads written, not spoken.",
    c4: 4, c4Why: "108 chars, one breath; the quoted phrase costs a few chars but IS the selling detail.",
    c5: 3, c5Why: "Fresh — no traffic, alarm, or oversleeping — but 'the meeting/schedule changed' is a crowded office frame, so several of the 2,016 entries may reach it.",
    details: 3, // 9 a.m., 8:30, quoted phrase
    punchKind: "reversal",
    expectation: "Being on time for the 9 a.m. means not being late.",
    payoff: "'by being on time' — the speaker missed the meeting BECAUSE he was on time, but the payoff only restates the setup's paradox.",
  },
  {
    id: "meeting-the",
    text: "Sorry I'm late — the 9 a.m. started at 8:30 to ‘respect everyone’s time’, so I missed it by being on time.",
    c1: 5, c1Why: "Names the lateness, the workplace, and the morning scramble.",
    c2: 4, c2Why: "Same true reversal as meeting-you: punctuality flips to lateness, payoff in the last words.",
    c3: 3, c3Why: "Impersonal — 'the 9 a.m. started' names no one responsible, so the human stake is weaker: the deadpan confrontation with the manager is missing.",
    c4: 4, c4Why: "106 chars, one breath.",
    c5: 3, c5Why: "Fresh, but the early-meeting frame is findable among 2,016 entries.",
    details: 3, // 9 a.m., 8:30, quoted phrase
    punchKind: "reversal",
    expectation: "Being on time for the 9 a.m. means not being late.",
    payoff: "'by being on time' — punctuality itself caused the miss, but nobody is blamed.",
  },
  {
    id: "badge-job",
    text: "Sorry I'm late — my badge opened the wrong office, and they offered me a job.",
    c1: 5, c1Why: "Names the lateness and the workplace (badge, office).",
    c2: 3, c2Why: "A twist, but the mechanism has a gap: entering the wrong office does not naturally lead to a job offer — the reader must invent why they offered one. The reversal is real but under-explained, so C2 caps below a clean reversal.",
    c3: 4, c3Why: "Sayable deadpan; concrete details: the badge and the wrong office. Human stake: the manager hears another company wants the speaker.",
    c4: 5, c4Why: "77 chars, the tightest real candidate; payoff in the last words.",
    c5: 3, c5Why: "'Wrong office/building' is a findable lateness frame; the job-offer payoff differentiates it, but a few entries may reach it.",
    details: 3, // badge, wrong office, job offer
    punchKind: "reversal",
    expectation: "A badge opens MY office.",
    payoff: "'they offered me a job' — the access tool delivers the speaker to a competitor who wants him.",
  },
  {
    id: "van-space",
    text: "Sorry I'm late — my neighbour’s van blocked my driveway, so I drove it here. It’s in your space.",
    c1: 5, c1Why: "Names the lateness, the morning scramble, and the workplace ('your space').",
    c2: 4, c2Why: "True reversal of the result: the obstacle becomes the transport, and it follows the speaker into the office — the payoff 'It's in your space' is a new concrete image in the last words, with the manager as the victim.",
    c3: 3, c3Why: "Sayable deadpan, but 'I drove it here' needs the keys — a plausibility gap the reader must fill. 'Blocked driveway' is also a known excuse frame.",
    c4: 4, c4Why: "96 chars, tight; payoff in the last words.",
    c5: 3, c5Why: "Driveway-blocked is a common excuse; the van-driving twist is fresh, but the frame is findable.",
    details: 3, // neighbour's van, driveway, your space
    punchKind: "reversal",
    expectation: "Blocked in the driveway means I cannot leave.",
    payoff: "'It's in your space' — I arrived driving the obstacle, and it now occupies the manager's parking space.",
  },
  {
    id: "jumpstart-yours",
    text: "Sorry I'm late — I stopped to jump-start a stranger’s car, and it was yours.",
    c1: 5, c1Why: "Names the lateness and the morning scramble.",
    c2: 3, c2Why: "An identity reveal, not a reversal of the RESULT: the delay (helping) is unchanged — only WHO was helped flips. 'It was yours' is a reveal, not a new action/image, so C2 caps at 3.",
    c3: 4, c3Why: "Sayable deadpan; concrete detail: the jump-start. Human stake: the manager's own car caused the lateness.",
    c4: 5, c4Why: "76 chars, the tightest candidate.",
    c5: 2, c5Why: "'Stopped to help a stranger' is a classic, first-thought excuse frame — several of the 2,016 entries will do a good-Samaritan delay.",
    details: 2, // jump-start, yours
    punchKind: "reversal",
    expectation: "The stranger whose car I jump-started is a stranger.",
    payoff: "'it was yours' — the person I am apologizing to caused my lateness.",
  },
  {
    id: "lift-buttons",
    text: "Sorry I'm late — the lift stopped at every floor; someone pressed all the buttons, and it was me leaning on the panel.",
    c1: 5, c1Why: "Names the lateness and the morning scramble (the lift).",
    c2: 3, c2Why: "A culprit reveal, not a result flip: the lateness cause is self-inflicted, but the result does not reverse — only the vandal's identity does. The payoff 'leaning on the panel' explains rather than punches.",
    c3: 4, c3Why: "Concrete detail: the lift panel; a recognizable accidental self-own.",
    c4: 3, c4Why: "118 chars, near the cap; the middle clause explains the joke before the turn.",
    c5: 3, c5Why: "Lift trouble is a known lateness trope, though the self-own angle is less common.",
    details: 2, // lift, panel
    punchKind: "reversal",
    expectation: "Some anonymous vandal pressed every button in the lift.",
    payoff: "'it was me leaning on the panel' — the saboteur is the speaker, by accident.",
  },
  {
    id: "charger-laptop",
    text: "Sorry I'm late — I went back for my laptop, then for its charger, and now I'm here with the charger and no laptop.",
    c1: 5, c1Why: "Names the lateness and the morning scramble.",
    c2: 3, c2Why: "The errand's result inverts (accessory present, main thing absent), but 'forgot the main thing' is a familiar comic beat — half-guessable from 'went back... then for its charger'.",
    c3: 4, c3Why: "Recognizable: going back for forgotten things. Concrete: laptop vs charger.",
    c4: 4, c4Why: "114 chars, tight; payoff in the last words.",
    c5: 2, c5Why: "'I forgot something and went back' is a first-thought lateness frame.",
    details: 2, // laptop, charger
    punchKind: "reversal",
    expectation: "Going back for the forgotten thing fixes the forgetting.",
    payoff: "'with the charger and no laptop' — the errand returns with the accessory, not the thing.",
  },
  {
    id: "firealarm-shoes",
    text: "Sorry I'm late — the fire alarm went off, so I carried my laptop down nine floors. I'm here with a laptop and no shoes.",
    c1: 5, c1Why: "Names the lateness and the morning scramble (fire alarm, nine floors).",
    c2: 3, c2Why: "Priority inversion (laptop over shoes) is a real twist with a concrete image payoff, but the fire-alarm setup half-implies a chaotic exit — 'no shoes' is guessable once 'carried my laptop down nine floors' is read. Escalation more than reversal.",
    c3: 4, c3Why: "Concrete: nine floors, laptop, no shoes. Human stake: the work-obsessed evacuee.",
    c4: 3, c4Why: "119 chars, one char from the cap; two sentences, setup-heavy.",
    c5: 3, c5Why: "Fire drill/alarm is a known excuse family, though the laptop-over-shoes priority is fresh.",
    details: 3, // fire alarm, nine floors, laptop/no shoes
    punchKind: "reversal",
    expectation: "In a fire alarm you grab the essentials — shoes, keys, wallet.",
    payoff: "'a laptop and no shoes' — the speaker saved the work laptop and forgot his shoes.",
  },
];

// Gate: /output/entry.txt must be UTF-8, 1-120 chars, not only whitespace, one line.
function gateCheck(text: string): string | null {
  if (text.trim().length === 0) return "empty or whitespace-only";
  if (text.length > 120) return `too long: ${text.length} chars (max 120)`;
  if (text.length < 1) return "too short";
  if (text.includes("\n") || text.includes("\r")) return "not a single line";
  return null;
}

function total(c: Candidate): number {
  return c.c1 + c.c2 + c.c3 + c.c4 + c.c5;
}

function main(): void {
  const scored = CANDIDATES.map((c) => {
    const err = gateCheck(c.text);
    if (err) throw new Error(`candidate ${c.id} fails gate: ${err}`);
    if (c.punchKind !== "reversal" && c.c2 > 3) {
      throw new Error(`candidate ${c.id}: non-reversal punch cannot score C2 > 3`);
    }
    if (total(c) > 20) {
      throw new Error(`candidate ${c.id}: builder self-score ${total(c)}/25 exceeds the 20 cap`);
    }
    return { ...c, score: total(c) };
  });

  // Strict winner: highest total; deterministic tiebreaks in judge-criterion order,
  // then detail density, then shorter text. A tie surviving all tiebreaks is an error.
  const ranked = [...scored].sort(
    (a, b) =>
      b.score - a.score ||
      b.c2 - a.c2 ||
      b.c3 - a.c3 ||
      b.c1 - a.c1 ||
      b.details - a.details ||
      a.text.length - b.text.length,
  );
  const winner = ranked[0];
  const runnerUp = ranked[1];
  if (
    winner.score === runnerUp.score &&
    winner.c2 === runnerUp.c2 &&
    winner.c3 === runnerUp.c3 &&
    winner.c1 === runnerUp.c1 &&
    winner.details === runnerUp.details &&
    winner.text.length === runnerUp.text.length
  ) {
    throw new Error(`no strict winner: ${winner.id} ties ${runnerUp.id} on every tiebreak`);
  }

  for (const c of ranked) {
    console.log(
      `${c.id.padEnd(16)} ${c.score}/25  (C1 ${c.c1} C2 ${c.c2} C3 ${c.c3} C4 ${c.c4} C5 ${c.c5})  ${c.text.length} chars  ${c.details} details`,
    );
  }
  console.log(`\nWINNER: ${winner.id} — ${winner.score}/25 (runner-up ${runnerUp.id} ${runnerUp.score}/25)`);

  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")), { recursive: true });
  writeFileSync(outPath, winner.text, "utf8");
  console.log(`wrote ${outPath} (${winner.text.length} chars)`);
}

main();
