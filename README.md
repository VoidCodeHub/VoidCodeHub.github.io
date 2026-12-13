# VoidCodeHub.github.io

Official organization portal and website for **[VoidCodeHub](https://github.com/VoidCodeHub)** — an open-source software hub for everyday tools, Android apps, Windows utilities, and Linux CLI projects.

Visit the live website at: **[https://voidcodehub.github.io](https://voidcodehub.github.io)**

---

## Features

- **VoidCodeHub Identity**: Designed around the VoidCodeHub logo and dark cyan aesthetic.
- **Live Repository Explorer**: Fetches public repositories directly from `https://api.github.com/orgs/VoidCodeHub/repos` with real-time search and platform category filtering (`Tools`, `Android`, `Windows`, `Linux`).
- **Zero Build Step**: Pure static HTML, Tailwind CSS, and Vanilla JavaScript with `.nojekyll` enabled for instant GitHub Pages deployment.

---

## Local Development

```bash
git clone https://github.com/VoidCodeHub/VoidCodeHub.github.io.git
cd VoidCodeHub.github.io
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

---

## License

Distributed under the [MIT License](LICENSE).
