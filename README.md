# कही · Kahi

Put your own words on your own photos. Free, no sign-up, and your words stay on your phone.

- **Choose a photo** and Kahi finds its calm part (sky, mist, water, a plain wall) and places your words there.
- **Your words library**: add your own lines, lyrics, poems and notes. They're saved on your phone only (local storage), never on a server. Paste many at once, import a .txt or Word .docx file (Google Docs can download either), and export or import your library as a file.
- **Starter lines** by Frankie ([@Frank](https://instagram.com/Frank)), from his songs and notes. When you use one, a small "— Frankie" credit goes under it (you can turn it off) and the caption credits him.
- **Two mixed fonts**: a bold headline plus a handwritten line, in 10 pairs. Hindi and Telugu get matching Devanagari and Telugu fonts automatically.
- **Edit**: drag to move, pinch to resize the words (or zoom the photo), 14 colours plus any colour, darken, film fade, soft shadow.
- **Sign it** with your own name (any script) and Instagram handle, or no mark.
- **Sizes**: Post 4:5, Story 9:16, 1:1. **Share** sends it straight to Instagram.
- **Optional AI**: add your own free Gemini key (AI button) and Kahi also reads the photo and writes new lines for it. The key stays on your phone and goes only to Google.

## Install it on your phone

Open the site in Chrome and tap **Install app** (or **⋮ → Install app**). After that, share a photo from your Gallery straight into कही.

## Deployment

A static Cloudflare Worker (`kahi`), connected to this repo: every push to `main` redeploys it, using [`wrangler.jsonc`](wrangler.jsonc). No secrets are needed.

## License

MIT
