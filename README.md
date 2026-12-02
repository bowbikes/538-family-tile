# Familia Ríos: Apple TV family plan prototype

An interactive tvOS-style storyboard from a behavior change design sprint. The concept is an international Apple TV family plan with a Family shelf, watch parties that work live or later, reactions, voice notes and a family goal. The persona is Lea, who moved to the US from Colombia, and the scenario is USA vs Colombia in Bogotá.

Student concept prototype, not tested with users. Not affiliated with or endorsed by Apple. All people, shows and messages are fictional.

**Try it:** https://billwhite.me/538_family_tile/

## Low-fi redo sketches
`sketch/` is a rough, sketch-level storyboard for the sprint 3 redo, in seven frames, all shown below. Grey boxes with an X stand in for images, red circles mark what someone taps, and sticky notes give the reasoning or theory behind each screen.

- **Just look:** scroll down. Click a frame to open it full size. The PNGs are in [`sketch/frames/`](sketch/frames/).
- **Click through:** download the repo (Code → Download ZIP) and double-click `sketch/index.html`. It needs no server. Arrow keys, Space or Next move through it, and so does clicking a red-circled button. `index.html?s=N` opens frame N.
- **Change the wording:** the text is in the `FRAMES` list in `sketch/sketch.js`, the styles in `sketch/sketch.css`. Regenerate the PNGs on Windows with `powershell -ExecutionPolicy Bypass -File sketch\render.ps1`.

The handwriting font is Windows' Ink Free. On a Mac the browser version falls back to Bradley Hand or Chalkboard SE, so it looks a little different there. The PNGs are the same everywhere.

1. **Onboarding:** Mamá joins from a WhatsApp link, sees what's in it for her, then gets one small step right with Valentina's help.

   ![Frame 1, onboarding: Mamá's first two minutes on her phone](sketch/frames/1-onboarding.png)

2. **Family Zone:** a shared space on the TV with photos, videos, reactions, voice notes, drawing, and who's here now.

   ![Frame 2, Family Zone: a virtual third space on the TV](sketch/frames/2-family-zone.png)

3. **Smart picks:** the times the family is usually free together (Sunday 4 PM in Seattle is 7 PM in Bogotá), and shows picked for the group, each with a reason.

   ![Frame 3, smart picks: what to watch and when everyone is free](sketch/frames/3-smart-picks.png)

4. **Watch party, planning:** live or later, who's invited, and how to be together. Papá says yes from WhatsApp.

   ![Frame 4, watch party planning on the TV and Papá's phone](sketch/frames/4-watch-party-plan.png)

5. **Watch party, live:** the match with the family in video tiles, plus reactions and drawing, like a video call.

   ![Frame 5, a live watch party with family video tiles](sketch/frames/5-watch-party-live.png)

6. **Nudges to share:** Abuela is invited to share her Sunday cooking after Lea hearted her recipe, Lea sends a show she just finished to only Papá, and Tío gets a match-day invite.

   ![Frame 6, nudges that help the quieter relatives share](sketch/frames/6-nudges-share.png)

7. **Nudges to come back:** after five quiet weeks Lea gets Mamá's photo instead of a guilt message, then a two-minute catch-up and a check on her settings.

   ![Frame 7, nudges that welcome Lea back after five quiet weeks](sketch/frames/7-nudges-come-back.png)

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
- `sketch/`: the low-fi redo storyboard, described above.

The page makes no outside requests: the font is self-hosted and all art is drawn in code.

## Credits
Concept by Bill and his sprint group. Built with Claude Code (Anthropic), which wrote the code and drew the illustrations. The persona and scenario came from the course. The method is the Behavior Change Design Sprint guide by Lucas Colusso, Gary Hsieh and Donghoon Shin.

## Live copy
The billwhite.me copy is `public/538_family_tile/` in the site repo. It's unlisted (noindex) and leaves out `frames/`, `render.ps1`, `serve.mjs`, `sketch/` and this README. To update it, copy the changed files over and bump every `?v=N` in `index.html`, because Cloudflare caches assets for 4 hours.
