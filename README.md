# VoidCodeHub.github.io

Official organization portal and website for **[VoidCodeHub](https://github.com/VoidCodeHub)** — an open-source software hub for everyday tools, Android apps, Windows utilities, and Linux CLI projects.

Visit the live website at: **[https://voidcodehub.github.io](https://voidcodehub.github.io)**

---

## Features

- **Clean Dark Design**: Built with HTML5, Tailwind CSS, and Vanilla JavaScript matching the VoidCodeHub identity.
- **Live Organization Repositories**: Automatically fetches public repositories from the GitHub API (`https://api.github.com/orgs/VoidCodeHub/repos`) with category filtering.
- **Featured Project — SMOKE OS**: Connects to the GitHub Releases API of `VoidCodeHub/smoke-iso` for live ISO download links, SHA256 checksums, and quickstart guides.
- **Zero Build Overhead**: Pure static site ready for GitHub Pages deployment.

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
