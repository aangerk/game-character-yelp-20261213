# Your Game Character's One-Line Yelp Review of How You Play

[![make.fun · u-azazex-your-game-character-s-one-line-yelp-review-d1c01153](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![rank](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/aangerk/game-character-yelp-20261213/rank.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![reward](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/aangerk/game-character-yelp-20261213/reward.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)

A Yelp-style review of the player, written by the video game character
they control, in one line of at most 199 characters. See the bounty:
https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153

## The entry (191 characters)

> ★☆☆☆☆ Terrible service. It's-a me, Mario, and this player has thrown me off the same cliff 47 times to see if I can fly. I cannot — I am a plumber. Mamma mia. Would not respawn for him again.

## Why this line

- **Yelp shape, Mario voice:** it opens with a one-star rating and the
  reviewer's classic verdict, "Terrible service", then every complaint
  is unmistakably Mario's — "It's-a me", a plumber's job description,
  and a "Mamma mia" that only he would file in a customer review.
- **One exact habit:** the same cliff, 47 times, thrown off to "see if
  I can fly" — the respawn-into-the-same-death loop every player
  recognises in their own save file.
- **The punchline:** "I cannot — I am a plumber" deflates the player's
  physics experiment with the plainest possible job title, and the
  standard reviewer's promise never to return becomes a refusal to
  respawn: "Would not respawn for him again."
- **No stock grumble:** nothing about coins or Goombas; the complaint
  is about being used as a test pilot by the person holding the
  controller, which is exactly the pettiness a character would nurse.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, for local checks). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a self-check that the line is 1–199 characters.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 191 characters (203 bytes UTF-8), inside the 1–199
  character gate, with no link.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
