# Byte survey

Feedback survey for the Binary Brains workshop "How to Think Like a Computer" (16 December 2026), hosted by Byte, the club mascot.

- `index.html` is the survey page, served by GitHub Pages.
- `byte/byte-mascot.js` is Byte from [binary-brains-leaderboard](https://github.com/nan0dev06/binary-brains-leaderboard/tree/main/byte), with one added reaction, `grumpy`, made only from parts Byte already has (angry eyes, frown, rain cloud).
- `js/sound.js` and `assets/sounds/` are the arcade sound effects from the leaderboard. Changed here for phones: the sounds download in the background after the page has loaded, and play through Web Audio so they start the instant you tap. Until a sound has downloaded, its built-in synth version plays instead. The sounds are CC0 by Juhani Junkala (see `assets/sounds/LICENSE.txt`). The speaker button mutes them.
- `apps-script/Code.gs` is the Google Apps Script web app that adds each answer as a row in the results spreadsheet.

## Questions

Every rating is five circles labelled, left to right, Very good, Good, Neutral, Bad, Very bad. They are saved as 5 down to 1, so higher is better. Picking Very bad makes Byte grumpy.

1. Overall, how was the workshop?
2. How well did you understand the workshop?
3. How much did you understand each topic? (Sorts, Time complexity, Finding bugs, Divide and conquer)
4. How easy was it to follow along? Answers 1 to 3 also ask which parts were hard.
5. How good a job did Binary Brains do bringing this workshop to USAL?
6. Be honest: how good is Binary Brains as a club?
7. Anything else about the workshop? (optional text)
8. What would you suggest Binary Brains improve? (optional text)

## How answers are saved

The page sends each finished survey to the Apps Script web app (`ENDPOINT` in `index.html`). The script checks the answers and appends one row to the **Responses** tab of the results sheet. The **Summary** tab shows the average for each rating and how many students found each part hard.

Until `ENDPOINT` is set, the page runs as a preview and saves nothing.

## Changing the script

Edit it in Apps Script, then **Deploy > Manage deployments > Edit > Version: New version**. Editing the existing deployment keeps the same URL, so the page needs no change.
