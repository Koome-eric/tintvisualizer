# TintVision Window Tint Configurator

"See Your Vehicle Before You Tint It"

TintVision is a premium, dark luxury automotive SaaS configurator showcasing real-time vehicle customized window tint selection, dynamic SVG body color overlays, responsive Before/After split sliders, user configurations index with cloud-ready Prisma structures, and live admin analytics logboards.

Designed in style of modern high-end brands (Tesla, Porsche, Rivian, Stripe, and Apple) with responsive layouts from mobile through ultrawide displays.

---

## Tech Stack & Architecture

- **Framework**: React 19 + Vite + TypeScript (Client-Optimized Single Page Application)
- **Styling**: Tailwind CSS v4 + Glassmorphism surfaces + Inter & Space Grotesk Google typography
- **Animations**: Framer Motion (`motion/react`) for smooth page transitions and micro-interactions
- **Database (Cloud-Ready)**: Prisma ORM with PostgreSQL schema and seeder script
- **State Management**: Highly optimized, lightweight reactive state propagation (mimicking Zustand features using modern declarative React patterns)

---

## File Deliverables Built

### Core Configuration & Types
- `/src/types.ts`: Type safe vehicle specifications, VLT parameters, and saved configurations models.
- `/src/data/mockVehicles.ts`: Complete data mapping for all requested 10 major brands (Toyota, Honda, Ford, Tesla, BMW, Mercedes-Benz, Audi, Chevrolet, Nissan, Lexus), with 5 models, 3 years, 3 trims, and 5 custom metallic color swatches each.

### Client Configurator & Visualizer Views
- `/src/components/HeroSection.tsx`: Deep ambient dark luxury automotive showcase.
- `/src/components/VehicleConfigurator.tsx`: Cascading brand & model selectors with custom Swatch indicators.
- `/src/components/VehiclePreview.tsx`: Multi-view SVG layer-based vector renderer simulating Side View, Front View, and Rear View. Modulates opacity behind linear gradient glass gloss highlights dynamically!
- `/src/components/BeforeAfterSlider.tsx`: High-precision horizontal split comparator showing untinted vs. customized window specifications. Works flawlessly on mobile/touch screens.
- `/src/components/TintControls.tsx`: Micro-detailed, safety VLT range trackers with alert warning logs.
- `/src/components/SavedConfigs.tsx`: Spec save manager displaying stored specification layouts and database record simulations. Supports instant re-loading of specs into visualizer!
- `/src/components/AiPreview.tsx`: Promotes diffusion rendering teasers with informational model details.

### Admin Dashboard Views
- `/src/components/AdminDashboard.tsx`: Clean metrics monitoring platform featuring SVG progress charts, top vehicle breakdowns, and database activity logs.

### Database Operations
- `/prisma/schema.prisma`: Production-grade database schemas outlining relationships (Brand -> CarModel -> CarYear -> CarTrim -> CarColor -> SavedConfiguration).
- `/prisma/seed.ts`: Fully featured data seed logic matching the configurator datasets for quick Postgres migrations.

---

## Running the Application

This is a production-quality frontend MVP. Since it runs in the standard AI Studio preview runtime, all components are fully dynamic and interactive!

1. Open the preview window to interact with the vehicle selector.
2. Select any brand or color to update the body colors of the car vector instantly.
3. Slide window tint controllers to observe transparent silhouettes fading elegantly.
4. Try out the horizontal swipe-to-compare bar.
5. Save a custom spec (stored instantly in client-side secure localStorage) and watch it appear in your database log deck.
6. Toggle to the Admin Analytics panel to analyze mock platform telemetry!
