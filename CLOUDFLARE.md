# Deploy len Cloudflare Pages

## Thong tin cau hinh

| Truong | Gia tri |
| --- | --- |
| Repository | https://github.com/Tranvantoi123566/game |
| Branch | `main` |
| Framework preset | `None` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | mac dinh (khong can dat) |

`npm run build` chay `scripts/build.js`, copy cac file can thiet vao `dist/`:
`index.html`, `css/`, `js/`, `images/`, `favicon.ico`, `ads.txt` va hai file
`node_modules/animate.css/animate.min.css`, `node_modules/jquery/dist/jquery.min.js`.

`dist/` nam trong `.gitignore` nen khong bi commit.

## Cac buoc

1. Vao https://dash.cloudflare.com/?to=/:account/workers-and-pages
2. Chon **Create** > **Pages** > **Connect to Git**.
3. Cap quyen GitHub va chon repo `Tranvantoi123566/game`.
4. Chon branch `main`.
5. Dat **Build command** = `npm run build`.
6. Dat **Build output directory** = `dist`.
7. Bam **Save and Deploy**.

Sau khoang 1 phut, site co o `https://game-<hash>.pages.dev`.
Moi lan push len `main`, Cloudflare tu build lai.

## Kiem tra truoc khi deploy

```bash
npm run build
python -m http.server 8000 --directory dist
```

Mo http://localhost:8000/#vi de thu.

## Luu y

- File `CNAME` (flexboxfroggy.com) khong anh huong Cloudflare Pages vi no chi dung cho GitHub Pages.
- `ads.txt` va ma Google Analytics/AdSense van con trong `index.html`. Neu khong muon, xoa cac the `<script>` tuong ung truoc khi deploy.
- Gioi han Pages Free: 20.000 file va 25 MiB moi file. Site nay chi co 36 file, file lon nhat 0,7 MB.
