# Writing an Echo Story

Each story is one file in this folder. To add a story:

1. Copy a story file, for example `lantern-pines.js`, and give the copy a new name.
2. Change the words.
3. Add one line for the new file in `story-paths/index.html`, next to the other story lines. The order of those lines is the order of the story menu.

## The rule that matters most

The player can't see anything, so they shouldn't have to remember anything either.

- Every scene ends with its choices read aloud. The game does this for you.
- Give each scene 2 or 3 choices, never more.
- Keep sentences short. They sound better read aloud.
- Use sounds, smells and touch more than how things look.

## The parts of a story

- `id`: a short name with no spaces. It is used for saving.
- `title`: read out in the menu.
- `about`: a few words read out after the title in the menu.
- `hears`: words the microphone might hear for this story in the menu.
- `names`: the names of your characters. The AI narrator is never allowed to use them, so it can't make up things about your characters.
- `start`: the first scene.
- `endings`: every ending's name.

## The parts of a scene

- `text`: the lines read out.
- `place`: a few words about where the scene is, for the optional AI narrator.
- `sound`: optional. Played before the words. One of `bell`, `foghorn`, `knock`, `wind`, `beep` or `chime`.
- `choices`: each one has these parts:
  - `label`: read out as "Say one, to *label*".
  - `hears`: the words that pick this choice. Saying the number always works too.
  - `to`: the scene this choice leads to.
  - `sets`: optional. Remembers something, like `'key'`.
  - `needs`: optional. Only offers this choice if that something was set.
- `ending`: makes the scene an ending. An ending has no choices.

A scene's text, and an ending's name, can change depending on what was set. See `mine` in `night-ferry.js` and `present` in `goblin-bakery.js`.

## Words not to use in `hears`

These words are already commands, so don't use them in `hears`: help, repeat, choices, restart, stories, menu, hub, donate, narrator, load, delete, new player. "Save" on its own is fine: in that scene it picks the choice.
