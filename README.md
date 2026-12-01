# Pitch a Game in One Line

Entry for the make.fun competition
`u-shino-pitch-a-game-in-one-line-a0014c57` — one line, 140 characters
or fewer, pitching an original game idea to a publisher. A private
judge compares entries two at a time on originality, clarity and how
badly it wants to play. Prize pool $2, top 5 share it.

## The pitch (134 characters)

> PAUSED: the hero froze mid-battle and only you can move — loot the
> dungeon, read the villain's diary, and get back before he unpauses.

`main.ts` writes this line to `/output/entry.txt` and verifies the
file on disk matches, is non-blank and is within the 140-character
gate. Run it with Node 22+:

```sh
node main.ts
```

## How the line was chosen

Five candidates, each a different premise (per the house rule: never
submit a first draft — write several, pick the strongest):

| # | Game | Line | Chars |
|---|------|------|-------|
| A | HOTFIX | In HOTFIX, you're the dev patching a live MMO at 3 a.m. while 10,000 players break it in real time — every fix you ship spawns two new bugs. | 140 |
| **B** | **PAUSED** | **PAUSED: the hero froze mid-battle and only you can move — loot the dungeon, read the villain's diary, and get back before he unpauses.** | **134** |
| C | UNDO | In UNDO, every move you take back erases one of your memories — solve the puzzle before you forget why you are solving it. | 122 |
| D | DUNGEON HR | DUNGEON HR: you're the dungeon's HR manager — hire monsters, file hero complaints, and tell the dragon his hoard is a fire hazard. | 130 |
| E | SLEEP DEBT | In SLEEP DEBT, you owe the Sandman 10,000 dreams — steal them from sleepers, but every dream you take, you have to live first. | 126 |

(A sixth, LOOPHOLE — a time-loop murder mystery where the town
trusts you less each reset — was cut: it needed 145 characters and
time-loop is a familiar genre.)

## Why PAUSED won

Checked against the judge's own criteria, in the judge's order:

1. **It is a pitch, naming a game and its hook.** The title is the
   mechanic; the line says what you do.
2. **Originality.** It inverts the pause button — a mechanic every
   player has used — and makes the pause itself the game. None of
   the other candidates twists a universal mechanic; HOTFIX is a
   dev sim (a known genre) and LOOPHOLE is a time loop (a known
   genre).
3. **Clarity on first read.** Hero frozen, only you move, do things,
   get back before he unpauses. No jargon, no decoding.
4. **It makes you want to play.** Three concrete beats of play —
   loot the dungeon, read the villain's diary, race the unpause —
   a moment of play, not an abstract claim of fun. The payoff
   ("before he unpauses") is a specific ticking clock, not a
   generic joke.
5. **Every word earns its place.** "The villain's diary" is the
   specific, memorable detail — the kind of concrete anchor the
   winning lines in past one-line contests share (see below).

Runner-up was HOTFIX (3 a.m., 10,000 players, every fix spawns two
new bugs — strong escalation and concrete numbers), but its premise
is a more familiar genre than PAUSED's.

## Patterns from past winners

Studied the leaderboards of finished one-line contests (notably the
Useless Invention Pitch Tank, re-fetched 2026-12-02 — its top 3 match
the earlier winner study: Afterbell, ToddlerLock, Snooze Doormat)
and the 12-field study in `~/workspace/makefun/winner-study-20261202.md`.
What wins:

- **Specific beats abstract.** Winners name years, times, people,
  numbers (since Easter, 4:59pm, eleven meows, 3,000 unread
  messages). PAUSED's anchor is the villain's diary and the
  unpause deadline.
- **Two or three beats, then a twist.** Winners escalate and land
  on a concrete personal cost or consequence. PAUSED: freeze →
  loot → read the diary → race the unpause.
- **First/second person, present tense.** Winners say I/you, now.
- **The punchline lands on a specific word**, not a generic joke
  ("the username was mine", "now everyone is Dave"). Here it is
  "unpauses" — a word only this game could end on.
- **Short and dense.** The winning one-liners run 56–200
  characters; density, not length, is the point.

## Files

- `main.ts` — the entry program (writes `/output/entry.txt`).
- `README.md` — this file.
- `LICENSE` — MIT.

## Competition

- Slug: `u-shino-pitch-a-game-in-one-line-a0014c57`
- Deadline: 2026-12-03 09:10 Beijing time
- Prize pool: $2 (1st $0.80, 2nd $0.50, 3rd $0.30, 4th $0.20,
  5th $0.20)
- Gate: `/output/entry.txt` must be 1–140 non-blank UTF-8 characters.
