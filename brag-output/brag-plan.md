# Zubayr IELTS: launch video plan

**What it is:** a free IELTS practice site with full Listening and Reading tests, AI feedback on Writing and Speaking, and daily General English practice. It was made by an experienced IELTS teacher.
**Who it's for:** IELTS candidates, mostly studying on their phones, who want practice that feels like the real exam.
**What sets it apart:** it's free with no card needed, and the practice is genuinely tactile. Dictation tiles spring in as you type, a wrong letter shakes, and a correct sentence verifies with a checkmark and a chime.
**Strongest claims (all real, from the site):** "IELTS practice that feels like the real exam". 37 Listening tests, 38 Reading tests, 338 Writing questions, 135 videos, 19 articles, 14 free books.
**Visual hook:** your own dictation tiles typing "the real exam". One letter goes wrong and shakes red, then the row verifies in green.
**Share caption:** see `share-copy.txt`.

## Angle
The headline's promise ("feels like the real exam") is proven by the product itself. The video opens on the newest work in the project: the tactile dictation with its spring letters, shake and checkmark.

## Tone and identity
Default tone: punchy, clean, soft transitions. The site's light theme throughout:
- **Background:** cream `#f6f5f1`
- **Ink:** `#14171c`
- **Accent:** red `#c8102e`
- **Correct:** green `#17784a`
- **Font:** Inter 400/600/700/800, the site's own files
- **Components:** the site's real CSS and markup: `ge-typ` tiles from `english.js` and the `lp-*` classes from the homepage

No personal data appears. The demo scores come from the homepage's own demo scenes (36/40 → Band 8.0, Writing 6.5 → 7.5).

## Music
120 BPM, so one beat is 0.5s and a bar is 2s, counted from frame 0. C major with the chords C, Am, F and G, two beats each. It uses a soft kick, offbeat hats, an eighth-note bass and a gentle pluck arpeggio. The effects are the site's own sounds, mixed under the music: the creamy dictation keystroke, the wrong-letter tone and an in-key chime on the checkmark. Soft swells lead into each cut. Every cut lands on a beat.

## Storyboard (20.0s, 30fps, 1920×1080)
| # | Time | Beats | Scene |
|---|---|---|---|
| 1 Hook | 0.0–3.0 | 0–6 | Giant `ge-typ` tiles type "the real exam" on 16th notes. Letter 6 goes wrong ("x"), shakes with a red ring, then it's corrected. At 2.0s the row verifies: tiles go green, the SVG checkmark draws and the chime plays. The line above reads "Hear a sentence, type it letter by letter." |
| 2 Reveal | 3.0–7.0 | 6–14 | The ZUBAYR IELTS logo and the "Free · No card needed" pill appear, then the H1 "IELTS practice that feels like **the real exam**" arrives word by word, with the red phrase last. It holds for 2.7s or more. |
| 3 Listening | 7.0–11.0 | 14–22 | The real demo stage, "Listening test / Real exam timing. Instant marking and your band.": 40 answer cells mark green or red on 16ths, the score counts to 36/40 and "Band 8.0" pops at 10.0. |
| 4 Writing | 11.0–15.0 | 22–30 | "Writing + AI feedback / Corrections you can learn from, with an estimated band.": three corrections flip on beats and the band climbs 6.5 → 7.0 → 7.5. |
| 5 Stats | 15.0–17.5 | 30–35 | The real stats row counts up on 16ths: 37 · 38 · 338 · 135 · 19 · 14. |
| 6 Outro | 17.5–20.0 | 35–40 | The site's CTA card, "Start practising today. It's free.", with a "Create a free account" button press and zubayr-ielts.com. |

Transitions dip through the background: old content goes out over 0.25s before the cut, and new content comes in over 0.3s after it. There's no muddy crossfade.
