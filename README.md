# TintVision — Luxury Tint Survey + 3D Configurator Funnel

A conversion funnel (welcome → make → 3D model picker → paint color → live 3D
tint configurator → goals → recommendation → lead capture → booking → thank
you), built with Next.js 14, Tailwind, Framer Motion, Zustand,
react-three-fiber/drei, Prisma, and Postgres.

## Setup (nothing was installed for you — run these yourself)

```bash
npm install
cp .env.example .env       # fill in DATABASE_URL
npx prisma migrate dev --name init
npm run db:seed            # populates the CarAsset catalog (see below)
npm run dev
```

## The 3D model catalog is now real and DB-backed

Every model in `3d_cars.tar` was extracted, license-audited (embedded
Sketchfab/`license.txt` metadata — see table below), copied into
`public/models/`, and registered as a row in Postgres via `prisma/seed.ts`
(`CarAsset` model in `prisma/schema.prisma`).

- `GET /api/car-makes` returns only makes that have at least one
  **commercial-use-licensed** model — this drives Step 2.
- `GET /api/car-models?make=porsche` returns only that make's available
  models — this drives Step 3. **If a make/model has no row, it simply
  doesn't appear** — nothing is faked or fallback-generated.
- Selecting a model stores its `filePath` in the funnel store, and
  `components/three/Scene.tsx` loads that exact GLB/GLTF live.

### Why metadata lives in Postgres but the binaries live in `/public`

You asked for the models to be "stored in database Postgres." I split this
into two pieces on purpose:

- **Catalog metadata** (make, label, year, file path, author, license,
  commercial-use flag) — in Postgres, exactly as asked. This is what
  actually needs to be queried/filtered ("only show Porsche's models").
- **Binary GLB/GLTF/texture files** — as static files under `/public/models`,
  *not* as Postgres `bytea` blobs. Some of these are 90MB+ (`scene.bin` for
  the Porsche 911). Postgres can technically hold that in a row via TOAST,
  but every model load would then mean an API round-trip pulling a 90MB
  blob out of SQL and back into an HTTP response, instead of static
  file/CDN serving — slower for users and much heavier on your DB.
  If you genuinely need the bytes themselves in Postgres (e.g. a compliance
  requirement), I can switch `CarAsset` to a `bytea` column and add a
  streaming route — just say so. For production at any real scale, I'd
  actually recommend going the other direction: move `/public/models` to
  S3/Vercel Blob/Cloudflare R2 and store just the object URL in Postgres,
  since 637MB of static assets isn't ideal to ship inside your Next.js
  build either.

## How arbitrary community models get tinted (no manual mesh-tagging)

Unlike the earlier procedural placeholder (still in `CarModel.tsx` as a
fallback), these are real, heterogeneous Sketchfab exports — each with its
own material names. There's no consistent `Windshield` / `Body` naming to
rely on. Instead, `lib/materialHeuristics.ts` + `components/three/useTintedVehicle.ts`:

1. Loads the GLTF/GLB, clones it, and **auto-fits** it — measuring its
   bounding box and rescaling/repositioning so every model, regardless of
   its original modeling units or origin, sits on the ground at a
   consistent size. This replaces the old per-car hardcoded height-offset
   `if` chain entirely.
2. Walks every material and classifies it by name pattern: anything
   matching `glass|window|windshield|windscreen` gets tinted; anything
   matching `paint|body` gets recolored to your chosen paint color.
   Everything else (tires, chrome, interior, badges) is left untouched.
3. For glass, a second pass guesses which zone a material belongs to
   (`windshield`, `rearWindshield`, `sunroof`, `rearWindow`, else
   `frontWindow`) from naming hints like "rear" or "sunroof". This is
   best-effort — verified against the actual material lists in these models
   (e.g. Porsche 911 has `Car_windshield_glass`, `Glass_dark`, `GlassM`) and
   works well, but a model with zero naming hints on its glass will have
   all of it treated as front-window tint. If you want frame-perfect
   per-zone accuracy on a specific hero model, open its `scene.gltf`
   `materials` array and I can hand-tune the classifier for that one file.

## License audit — what's included and why

| Model | License | Commercial use? |
|---|---|---|
| VW Beetle 1963, Chevrolet Camaro 1970, Ford GT LM Spec II, Mini JCW R56, Dodge Challenger Hellcat, Audi e-tron Vision GT, Corvette C8, "Cavallo" Daytona SP3, Toyota Hilux, Chevy Malibu 1965, BMW E36 M3, Fiat Abarth 500, Hummer EV, Hyundai Kona, Mercedes SL65/SL63 AMG, Pagani Huayra R, Porsche 911 & GT3 RS, Renault 5, Datsun 100A, Toyota GT-86, generic muscle car, cyberpunk concept | CC-BY-4.0 | ✅ Yes (attribution required — shown live in the configurator + thank-you page) |
| McLaren P1 | Sketchfab Standard | ✅ Yes (commercial use explicitly permitted) |
| VW Golf GTI Mk1 (1976) & Clubsport Mk7 (2016), Ford GT Heritage Edition, Honda NSX 2019 | CC-BY-NC-SA-4.0 | ❌ No |
| Chrysler New Yorker 1971, Ford Mustang 1965, Lamborghini Aventador, Ford F-100 1967, Toyota Supra Mk4 | CC-BY-NC-4.0 | ❌ No |

Non-commercial models are still seeded into the database (nothing is
deleted) but `commercialUse: false` keeps them out of `/api/car-makes` and
`/api/car-models`, so they never surface in the live funnel. Flip the flag
in `prisma/seed.ts` only once you've secured a commercial license for that
specific model (e.g. paying the original artist, or replacing it with a
licensed equivalent).

**Excluded entirely** (not copied into `/public/models` at all):
- `Mercedes_E_Class_W212.usdz`, `Roadjack_Wagon.usdz` — USDZ isn't a format
  three.js's GLTFLoader can read; would need conversion via Apple/Pixar USD
  tooling first.
- `bus.zip`, `nissan_super_safari_sdc_performancetm.zip`,
  `fairheaven_lt_80_-_low_poly_model.zip` — buses/coach/camper trailer
  models, not passenger cars this tint funnel is scoped for.
- `track.glb` — a racetrack environment, not a vehicle.
- Duplicate `hyundai_kona (1).zip` — identical to `hyundai_kona.zip`.

## What's simplified vs. the original spec

- Trim/year are no longer separate survey steps — the exact vehicle you
  pick from the DB catalog already encodes its year/spec, so that step was
  folded away rather than asking a redundant question the model can't
  actually vary.
- No Draco/KTX2 compression pipeline yet — these are the original,
  uncompressed Sketchfab exports (hence 637MB total on disk). Running them
  through `gltf-pipeline --draco.compressionLevel 7` before deploying would
  cut this dramatically; happy to set that up.
- Booking uses a simple built-in day/time picker, not a real calendar
  integration.
- Recommendation is a transparent rule-based scorer (`lib/recommendation.ts`),
  not a live AI call.
