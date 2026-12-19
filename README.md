# For Your Eyes Only 💗

A password-protected, manga/diva-style digital love story with chapters, mini-games, and a soundtrack that changes with the chapter.

**Password:** `2909` (hint on the gate: DD / MM)

## Run it locally

```bash
cd "paro-love-story"
python3 -m http.server 8899
```

Open <http://localhost:8899> and enter `2909`.

Opening `index.html` directly by double-clicking also works in most browsers, but a local server is more reliable for audio and image loading.

## Put it online for her

It is a plain static site — no build step. Upload the whole `paro-love-story` folder to any of:

- **Netlify** — drag the folder onto Netlify Drop
- **Vercel** — `vercel deploy`
- **GitHub Pages** — push the folder and enable Pages

Then send her the link. She opens it on her phone, types `2909`, and *Fantastic Baby* starts immediately (the password tap counts as the user gesture browsers require for autoplay). If a phone still blocks audio, she can tap the 🎵 button in the bottom-left player.

## Where to edit things

| What | File |
| --- | --- |
| Story text, chapter copy, captions | `index.html` |
| Quiz questions, answers, timelines, game text | `js/data.js` |
| Music file names + on-screen track titles | `js/data.js` (`TRACKS`) |
| Password | `js/data.js` (`PASSCODE`) |
| Colours, fonts, layout | `css/style.css` |
| Photos | `assets/photos/<category>/` |
| Music | `assets/music/` |

Photo counts are declared in `js/data.js` (`PHOTO_COUNTS`) — update them if you add/remove photos.

## Soundtrack map

| Moment | Track |
| --- | --- |
| Gate unlock | Fantastic Baby — BIGBANG |
| Prologue / sunrise chapter / finale | Bin Tere |
| First meeting / dessert chapter | Dildara |
| Her fire (hotness) chapter | Sheela Ki Jawani |
| Funny + cringe chapter | Love You Sasha |
| The dates + the apology | Kaise Mujhe Tum Mil Gaye |

## Assets

- 121 photos, resized to max 1280px and compressed for phones (≈27 MB total, lazy-loaded).
- 6 MP3 tracks (≈11 MB total).
- All images are grouped exactly by your labels: `cute`, `funny`, `hot`, `together`, `cringe`, `with_friends`.

## Note

The line "we went to eat birdes" was written as **biryani** in the story and the quiz. If you meant something else, change it in `index.html` (chapter 1) and `js/data.js` (the `memory` game).
