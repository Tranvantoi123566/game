# Deploy len Cloudflare Pages

## Thong tin cau hinh

| Truong | Gia tri |
| --- | --- |
| Repository | https://github.com/Tranvantoi123566/game |
| Branch | `main` |
| Framework preset | `None` |
| Build command | `npm run build` |
| Build output directory | `dist` |

## Vi sao truoc do build that bai

Cloudflare thay file `_config.yml` o goc repo nen tu nhan day la du an Jekyll
va chay `npx bundle exec jekyll build`. Repo nay khong phai Jekyll, nen lenh do
that bai voi loi `npm error could not determine executable to run`.

Da xu ly:

- Xoa `_config.yml` (chi dung cho GitHub Pages).
- Xoa `CNAME` (`flexboxfroggy.com`, cung chi dung cho GitHub Pages).
- Chuyen `animate.css` va `jquery` vao `vendor/` de build khong phu thuoc
  `node_modules`. `index.html` da tro sang `vendor/...`.

## Cac buoc

1. Vao https://dash.cloudflare.com/?to=/:account/workers-and-pages
2. Chon **Create** > **Pages** > **Connect to Git**.
3. Chon repo `Tranvantoi123566/game`, branch `main`.
4. O **Framework preset**, chon `None`. Neu khong thay, hay xoa moi gia tri
   tu dong dien trong **Build command**.
5. Dat **Build command** = `npm run build`.
6. Dat **Build output directory** = `dist`.
7. Bam **Save and Deploy**.

Neu project da tao truoc do: vao **Settings** > **Build configuration** >
**Edit configuration**, sua lai hai truong tren, roi **Retry deployment**.

## Build tao ra gi

`npm run build` chay `scripts/build.js`, copy vao `dist/`:

`index.html`, `css/`, `js/`, `images/`, `vendor/`, `favicon.ico`, `ads.txt`.

`dist/` nam trong `.gitignore` nen khong bi commit.

## Kiem tra truoc khi deploy

```bash
npm run build
python -m http.server 8000 --directory dist
```

Mo http://localhost:8000/#vi de thu.

## Luu y

- `index.html` van con ma Google Analytics va AdSense. Xoa cac the `<script>`
  tuong ung neu khong muon.
- Gioi han Pages Free: 20.000 file va 25 MiB moi file. Site nay co 28 file,
  file lon nhat 0,7 MB.
