# An Unfinished Story — Anshika

A responsive, cinematic 18-page single-page storytelling website by **RITESH.FRX**.

## Project files

- `index.html` — all 18 story pages and interactive elements
- `style.css` — responsive dark/burgundy/rose visual design
- `script.js` — page navigation, menu, letter animation, gallery, star interactions and music controls
- `assets/` — place your optional local music file here

## Run in VS Code

1. Extract the project ZIP.
2. Open the `Anshika_Unfinished_Story` folder in VS Code.
3. Install the **Live Server** extension if you do not already have it.
4. Right-click `index.html` and choose **Open with Live Server**.
5. The website opens in your browser. You can also use the bottom Back/Next controls or the top-right page menu.

## Add background music

Put an audio file named exactly `music.mp3` inside the `assets` folder:

`Anshika_Unfinished_Story/assets/music.mp3`

Then open the final page and press **Play music**. Music does not autoplay. Use the volume slider or Mute button to control it.

Only use music you have permission to use.

## Add photographs

Open page 05 and press **Add photos**. Select images from your phone or computer. They are previewed locally in the browser and are not sent to a server. Removing a photo removes it from the current preview. Refreshing the page clears these temporary previews.

## Personalise the content

- Page 04 memory cards are editable directly in the browser for the current session. To make permanent changes, edit their text in `index.html`.
- Edit the three message strings in the `data-message` attributes on page 12.
- Edit the `letter` text near the top of `script.js` to personalise the letter.
- Edit the `starLines` array in `script.js` to change the clickable star messages.
- Replace any poem text in pages 06–11 in `index.html` if you want to keep your exact original wording.

## Notes

- The six poetry pages are pages 06–11: four adapted from the handwritten notes and two newly written in the same emotional direction.
- The number **01** is used as a subtle recurring visual motif, not as a public display of anyone's private birthday.
- No backend, paid API, account or external photo upload is used.
- Google Fonts are loaded online; system serif/sans-serif fallbacks are included if the fonts are unavailable.
