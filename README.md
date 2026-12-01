# Familia Ríos: Apple TV family plan prototype

An interactive tvOS-style storyboard from a behavior change design sprint. The concept is an international Apple TV family plan with a Family shelf, watch parties that work live or later, reactions, voice notes and a family goal. The persona is Lea, who moved to the US from Colombia, and the scenario is USA vs Colombia in Bogotá.

Student concept prototype, not tested with users. Not affiliated with or endorsed by Apple. All people, shows and messages are fictional.

**Try it:** https://billwhite.me/538_family_tile/

## Run it locally
It's plain static files with no build step and no dependencies. Serve the folder over HTTP, because browsers block self-hosted fonts on `file://` pages:

```
node serve.mjs
```

Then open http://localhost:5183. Any static server works too, for example `python -m http.server 5183`.

- Controls: arrow keys and Enter, like a remote, or point and click. On a photo, ↓ opens the reaction tray. Esc goes back.
- `index.html?s=N` opens step N directly.
- Choices carry forward. A reaction in step 5, sharing Mi Barrio in step 4 and the audience picked in step 7 all show up on Mamá's phone in step 8.
- The side rail explains each step: what happens, why, and which theory construct it uses (incentives, goal setting, self-determination theory).

## The nine steps
1. **Join the family plan:** Mamá sets up the plan and invites Lea. One plan covers Seattle and Colombia, on the screens they already own.
2. **The Family tile:** the Family row on the home screen, with only what each person chose to share.
3. **Watch party:** watch live with the family in Bogotá, or record it to watch later with Jo.
4. **No spoilers:** the row hides the score and Papá's voice note about the match until Lea has watched.
5. **Watching together, later:** the family's live reactions pop up at the moment Colombia scores.
6. **Talk about it:** at full time, a voice note, or FaceTime with Valentina, the only one with an iPhone. Calling at midnight gets a gentle check first.
7. **Float a topic:** a Siri voice note about the December trip, with a choice of who hears it.
8. **Next morning in Bogotá:** Mamá hears the note and sees Lea's reaction on her Android phone.
9. **A goal for December:** three weeks later, a family goal Lea set herself, the steps toward it, and nudges she can switch on or off.

## Slide frames
`frames/` holds a 1920×1080 PNG of each step's end state. To regenerate them on Windows (needs Edge and Node):

```
powershell -ExecutionPolicy Bypass -File render.ps1
```

It loads each step with `?shot`, which hides the page shell.

## Files
- `index.html`: the page shell.
- `art.js`: SVG people, scenes, posters, flags, icons and waveforms. Everything is seeded, so frames come out identical on every render.
- `scenes.js`: the markup for each step's screen.
- `app.js`: step list and rail copy, state, spatial focus engine, actions and animations.
- `style.css`: page shell plus the tvOS-like tokens (glass, labels, capsule buttons, focus lift).
- `fonts/`: Inter, self-hosted under the SIL Open Font License (`OFL-Inter.txt`).
- `serve.mjs`: a dependency-free local server.

The page makes no outside requests: the font is self-hosted and all art is drawn in code.

## Credits
Concept by Bill and his sprint group. Built with Claude Code (Anthropic), which wrote the code and drew the illustrations. The persona and scenario came from the course. The method is the Behavior Change Design Sprint guide by Lucas Colusso, Gary Hsieh and Donghoon Shin.

## Live copy
The billwhite.me copy is `public/538_family_tile/` in the site repo. It's unlisted (noindex) and leaves out `frames/`, `render.ps1`, `serve.mjs` and this README. To update it, copy the changed files over and bump every `?v=N` in `index.html`, because Cloudflare caches assets for 4 hours.
