# rislang.com

The ris website, written in [ris](https://github.com/rislang/ris): every page
is a [Slim](https://github.com/domify/slim) template compiled into the
program, rendered onto one tape and written to `_site/`.

```sh
ris run site.ri          # writes _site/
ris run site.ri -- out   # writes out/
```

Preview locally with ris's HTTP and file server:

```sh
ris run site.ri
ris run serve.ri         # http://localhost:8000/learn.html
ris run serve.ri -- 8001 # optional alternative port
```

The server listens on loopback only. After editing, rebuild with
`ris run site.ri` and refresh the browser. Stop the server with `Ctrl+C`.

| File | What |
|---|---|
| `site.ri` | The generator: data, pages, the build |
| `serve.ri` | Local preview using `std/http` and `std/fileserver` |
| `highlight.ri` | A tiny lexer colouring the code samples |
| `views/` | Slim templates: layout, index, learn, tape |
| `code/` | Code samples shown on the pages |
| `assets/` | CSS, favicon, the tape/heap animation |

`_site/` is plain static files (with a `CNAME` for rislang.com): serve it
from GitHub Pages, Cloudflare Pages or any web server.
