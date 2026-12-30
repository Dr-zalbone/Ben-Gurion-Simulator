# Mandate: Palestine 1917–1948

A browser history game in the style of *Lapse* and *Reigns*, made for a history class on the years before Israel's declaration of independence. Play as David Ben-Gurion, as a Palestinian Arab leader or as a British official. Swipe to decide, keep four meters away from empty and full, and try to last until May 1948.

- 3 sides, 94 event cards and 38 endings
- A "What really happened" note after every card, and a full record at the end
- Works on phones and computers, with touch, mouse or arrow keys

## Play it locally

Open `index.html` in a browser. There is nothing to install or build.

## Put it on GitHub Pages

1. Merge these files into the `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.

The game appears after a minute or two at `https://<username>.github.io/<repository>/`.

## Put it on itch.io

1. Make a zip with `index.html` at its top level: `zip -r mandate.zip index.html style.css js fonts`
2. Create a project with **Kind of project: HTML**, upload the zip and tick **This file will be played in the browser**.
3. Set the size to 960 × 640, and turn on the mobile friendly and fullscreen options.

## Change it

- `js/content.js`: every card, choice, meter change, history note and ending. The format is explained at the top.
- `js/people.js`: characters, biographies and portraits.
- `js/engine.js`: the rules. Raise or lower `difficulty` to change how hard the game is.
- `node test.js`: checks the content and plays thousands of games to confirm that every ending can be reached.

## Sources and accuracy

Dates and events are real. Dialogue is invented, some characters are invented (and marked), and endings labelled "What if?" did not happen. Check any fact against a book or primary source before citing it. Further reading is listed in the game under **About and sources**.

Fonts: Josefin Sans and Alegreya Sans, under the SIL Open Font License (see `fonts/`).
