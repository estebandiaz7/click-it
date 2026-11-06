# Click It

A yes-or-no question game. Yes opens a WhatsApp chat. No is the trap: a hand tries to grab the cursor before that button can be clicked.

The cursor-grabbing interaction and artwork are Bård N Hovde's work.

Original pen: [Click the button!](https://codepen.io/bnhovde/pen/OJLYGKx)

Author: [Bård N Hovde](https://codepen.io/bnhovde/pens/popular)

This repository is a local Vite version of that pen. The concept, artwork, and interaction belong to Bård N Hovde.

## Run

1. `pnpm install`
2. Copy `.env.example` to `.env`.
3. Set the game text in `.env`. The page read those values. `VITE_QUESTION` is the yes-or-no question. Leave it empty and the page has no question. The Yes action sends a message to the `VITE_PHONE_NUMBER` on WhatsApp (country code included), you can change it to whatever action you want. Leave it empty and Yes does nothing. `VITE_YES_MESSAGE` is the text sent in that chat. Leave it empty and the chat opens with no text. `.env.example` is only a sample to copy.
4. `pnpm start`
5. Open the local URL Vite prints.

`.env` stays out of git.
