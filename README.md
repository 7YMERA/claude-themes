# claude-themes

My Claude themes, all in one place. Each theme is its own plugin in `themes/`, and this repo is the marketplace that lists them.

## Themes

| Theme | Look |
|---|---|
| **alif-skyline** | The look of [7ymera.github.io](https://7ymera.github.io): cobalt ink on pale blue paper by day, deep night-city navy by night, gold for warnings. A faint Kuala Lumpur skyline (Menara KL, Petronas Towers, Merdeka Maybank, The Exchange 106) and a ringed moon sit at the right edge behind the chat, clear of the text and the message box. |
| **alif-beach** | A beach. Warm sand paper and deep sea-teal ink by day, a moonlit shoreline by night, with a faint sun, drifting waves, a small boat and a palm at the right edge behind the chat. |
| **alif-kl-day** | Pixel-art Kuala Lumpur by day: a bright blue sky, pixel clouds and sun, a dense skyline (Menara KL, Petronas Twin Towers with their skybridge, Merdeka Maybank, The Exchange 106) and a grass strip along the bottom. Light mode only. |
| **alif-kl-night** | The same skyline at night: stars, a crescent moon and twinkling lit windows. Dark mode only. |
| **alif-pixel-meadow** | A soft meadow packed with a bajillion goofy pixel critters: a five-high critter tower wobbling while the top one flies a kite with a face, a mint derp in a party hat (asleep at night), cheering crowds on both hills, critters riding the clouds and three balloons, one sitting on the sun (fishing off the moon at night), a gopher, a baby riding on the main critter’s head, one peeking over the laptop, and the original typing away. Peach morning by day, plum starry night by dark. Light and dark. |
| **alif-kl-meadow** | The same critter crowd with the Kuala Lumpur skyline behind the meadow, drawn in smooth vector with true relative heights and in their real north-to-south order as seen from the west: Four Seasons Place and the Petronas Twin Towers (setbacks, pinnacles and skybridge), Menara KL on Bukit Nanas, The Exchange 106 and the Merdeka Maybank Tower with its faceted body and spire. Held at a hazy peach morning (it sets the app to light mode); a lit-up night version is in the source. Calmer critters: the tower barely sways and the derp only bobs, while the cheering crowds and balloon riders keep their bounce. |
| **alif-cosmic** | Deep space: an indigo sky with a soft nebula, the Milky Way, a slowly turning spiral galaxy and a ringed planet, with shooting stars crossing the top. A critter clings to a rock while a black hole pulls at its legs, another types at its laptop on a little moon, one shivers frozen in a drifting block of ice, and a rocket pilot, an astronaut and a planet sitter float by. Dark only (it sets the app to dark mode). |
| **alif-kl-meadow-night** | The night version of alif-kl-meadow, held at night (it sets the app to dark mode): the skyline lit up under a plum starry sky, a critter fishing off the crescent moon, the party-hat derp asleep, and warm lamp-lit text. |
| **alif-cosmic-critters** | Deep space with the critter crew, held at night (it sets the app to dark mode): a black hole with a lensed accretion disk slurping a screaming critter (a cool one in a helmet holds up a "brb" sign), a sun with shades and three orbiting planets (one with a rider), a rocket with a spacewalker on a tether, a UFO beaming a derp up, helmeted critters doing low-gravity hops by a critter-face flag on the moon, a critter napping on a ringed planet, a tumbling astronaut drifting past, comets and shooting stars, and the orange critter typing on an asteroid in its bubble helmet. |

![alif-pixel-meadow by day](previews/pixel-meadow-day.png)
![alif-pixel-meadow by night](previews/pixel-meadow-night.png)
![alif-kl-meadow by day](previews/kl-meadow-day.png)
![alif-kl-meadow by night](previews/kl-meadow-night.png)
![alif-cosmic](previews/cosmic.png)

Themes draw in the Claude desktop and mobile apps. The terminal and editors draw no themes.

## Install

At the prompt of a terminal session:

```
/plugin install alif-skyline --marketplace 7YMERA/claude-themes
/plugin install alif-beach --marketplace 7YMERA/claude-themes
/plugin install alif-kl-day --marketplace 7YMERA/claude-themes
/plugin install alif-kl-night --marketplace 7YMERA/claude-themes
/plugin install alif-pixel-meadow --marketplace 7YMERA/claude-themes
/plugin install alif-kl-meadow --marketplace 7YMERA/claude-themes
/plugin install alif-cosmic --marketplace 7YMERA/claude-themes
/plugin install alif-kl-meadow-night --marketplace 7YMERA/claude-themes
/plugin install alif-cosmic-critters --marketplace 7YMERA/claude-themes
```

Answer `y` to add the marketplace, then pick a scope. From a shell:

```
claude plugin install alif-skyline --marketplace 7YMERA/claude-themes
```

Install only one theme at a time to use: each sets the whole look, so with several enabled, the last to load wins.

## Add another theme

1. Copy `themes/alif-skyline` to `themes/<new-name>` and change `name` in its `.claude-plugin/plugin.json`.
2. Change the colours in `hooks/register.tsx`. The `makeColors` helper in `hooks/make-colors.js` builds the whole palette from a few anchor colours; leave that file as it is.
3. Add an entry for it to `.claude-plugin/marketplace.json`, with `"source": "./themes/<new-name>"`.
4. Run `claude plugin validate themes/<new-name>`.

## Check a theme

Look at it in both light and dark mode, with a long code block and at a larger text size. Automated checks cover contrast numbers but cannot paint.
