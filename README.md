# pixel.me

pixel.me turns an image into pixel art in the browser. Drop or select a file, choose an old-school preset, and the original stays beside the result, so you can see what changed. The picture never leaves the page.

![pixel.me home, with the image drop field](.github/assets/home.jpg)
![pixel.me settings and pixel art preview](.github/assets/readme-s2.png)
![pixel.me original image beside the pixel art result](.github/assets/readme-s3.png)

Live: https://pixelme-pi.vercel.app/home

## Scripts

```bash
npm install
npm run dev
npm run build
npm run start
```

`npm run dev` starts the local app at http://localhost:3000. `/` redirects to `/home`. `npm run lint:eslint:check` runs ESLint. `npm run lint:prettier:check` checks formatting. `npm run build` builds the production app. `npm run start` serves that build.

## Deploy

Vercel build command is `npm run build`. Production redirects `/` to `/home`.
