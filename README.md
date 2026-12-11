# sharmavinay.me

Portfolio of Vinay Sharma. React 19, Vite, Tailwind CSS v4, and the glass components of
[Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) (MIT, copied unchanged into
`src/components/liquid-glass/`, licence in that folder).

```sh
npm install
npm run dev      # local server
npm run build    # static site in dist/
```

- Copy lives in `src/site/content.ts`; pages in `src/site/pages.tsx` and `src/site/home.tsx`.
- Static files (CV, photos, logos, CNAME) are in `public/`.
- Pushing to `main` deploys with `.github/workflows/deploy.yml`
  (repo Settings → Pages → Source: **GitHub Actions**).
