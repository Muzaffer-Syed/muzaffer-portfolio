# Syed Muzaffer Hussain — Portfolio (Premium Edition)

An award-portfolio-style build: dark theme, glassmorphism, aurora gradients,
a particle constellation background, cursor spotlight, GSAP scroll animations,
3D project cards, an interactive timeline, and animated counters — all on top
of the original content.

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion (component animation, page transition, 3D tilt, counters)
- GSAP + ScrollTrigger (scroll-driven reveals, hero parallax)
- Lenis (buttery smooth scrolling, synced to GSAP's ticker)
- react-tsparticles + tsparticles-slim (particle background engine)
- Lucide React + react-icons/si (UI icons + brand tech logos)

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
portfolio/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── public/
│   ├── profile/
│   │   └── syed.jpg             # your real photo, used in the hero
│   └── projects/
│       ├── tarshiram.jpg         # real screenshot, cropped from your upload
│       ├── mihgems.jpg           # real screenshot, cropped from your upload
│       └── red-chilli.jpg        # real screenshot, cropped from your upload
└── src/
    ├── main.jsx
    ├── App.jsx                    # composes everything, lazy-loads below-fold sections
    ├── index.css
    ├── lib/
    │   └── gsap.js                 # single GSAP + ScrollTrigger registration
    ├── hooks/
    │   ├── usePrefersReducedMotion.js
    │   ├── useScrollReveal.js      # GSAP stagger-reveal hook for grids/sections
    │   └── useTypewriter.js        # cycling typewriter text hook
    ├── data/
    │   ├── socials.js              # contact info, social links, nav links
    │   ├── skills.js                # skill categories + proficiency + brand icons
    │   └── projects.js              # project details, images, device type, tech stacks
    └── components/
        ├── LoadingScreen.jsx       # premium animated preloader
        ├── SmoothScrollProvider.jsx # Lenis + GSAP ticker sync
        ├── CursorSpotlight.jsx     # mouse-following radial glow (desktop only)
        ├── ParticleBackground.jsx  # real react-tsparticles constellation
        ├── NoiseTexture.jsx        # subtle SVG grain overlay
        ├── BackgroundField.jsx     # aurora + gradient blobs + grid
        ├── FloatingTechIcons.jsx   # floating brand icons around the hero
        ├── MagneticButton.jsx      # magnetic hover + real click ripple
        ├── ScrollProgress.jsx
        ├── Navbar.jsx              # sticky, active-section highlighting
        ├── Hero.jsx                # profile photo, typewriter, GSAP parallax
        ├── SectionHeading.jsx
        ├── GlassCard.jsx
        ├── About.jsx
        ├── Timeline.jsx            # centered spine, alternating, scroll-filled line
        ├── Counter.jsx             # animated number counter
        ├── Stats.jsx               # 5+ Projects / 3+ Hackathons / 15+ Technologies
        ├── SkillBar.jsx            # animated progress bar with brand icon + glow
        ├── Skills.jsx              # GSAP stagger reveal + progress bars
        ├── DeviceMockup.jsx        # laptop/phone frame for real screenshots
        ├── ProjectCard.jsx         # 3D tilt + glare + glow border + mockup
        ├── Projects.jsx
        ├── Contact.jsx             # floating-label form, animated submit states
        └── Footer.jsx
```

## What's New in This Pass

- **Real project screenshots** — Tarshiram Diamonds, MIH Gems, and the new
  Red Chilli Restaurant project now show your actual uploaded screenshots
  inside pure-CSS laptop/phone device mockups (`DeviceMockup.jsx`), cropped
  to remove status bars, browser chrome, and letterboxing, then compressed
  to 50–105KB each. Rakshak AI and the Maternal Healthcare project still use
  the icon-banner fallback since no screenshots were provided for those —
  nothing was faked.
- **Red Chilli Restaurant** added as the 5th project, with its real Netlify
  demo link pulled from the screenshot's address bar.
- **Rakshak AI** now also carries the `👥 Team Project` badge with your full
  contribution list (Team Lead, Frontend Development, Project Ideation,
  Research, Presentation, Team Collaboration).
- **Profile photo** — your real photo now floats gently in the hero with a
  gradient glow ring and an "available" status dot.
- **Typewriter subtitle**, **magnetic buttons with real click ripples**
  (`MagneticButton.jsx`), an **animated scroll indicator**, and an
  **animated gradient name** in the hero.
- **Noise texture** (`NoiseTexture.jsx`) layered into the background stack.
- **Loading screen** — animated logo + progress bar on first load, then a
  Framer Motion page transition reveals the site.
- **Particle background** — a real `react-tsparticles` instance, configured
  with connecting links, a hover-grab interaction, and `pauseOnBlur` /
  `pauseOnOutsideViewport` so it stops computing entirely when the tab is
  hidden or scrolled out of view.
- **Aurora + cursor spotlight** — two more background layers, each respects
  `prefers-reduced-motion` and skips itself entirely when set.
- **GSAP ScrollTrigger** — powers the hero's scroll parallax and the
  **Timeline's scroll-scrubbed fill line**, which draws in as you scroll
  past a true centered-spine, left/right-alternating layout.
- **Smooth scrolling** — Lenis is wired into GSAP's ticker so ScrollTrigger
  stays in sync, and it takes over in-page anchor clicks for a smooth glide
  instead of an instant jump.
- **3D project cards** — tilt toward the cursor with a pointer-tracked glare
  and a glowing border, spring-damped so it feels tactile rather than jittery.
- **Skills** — each technology now shows its real brand icon with a hover
  glow, instead of plain bars.
- **Animated stat counters** — 5+ Projects, 3+ Hackathons, 15+ Technologies.
- **Floating tech icons** — React, Node, Python, MongoDB, Tailwind, Git, and
  Docker logos drift gently around the hero on desktop.

## Performance Notes

Built with these practices in mind:
- Below-the-fold sections are `React.lazy`-loaded so the initial bundle stays small.
- Canvas particles cap their count by viewport width, pause on tab-hide via
  `visibilitychange`, and skip entirely under reduced motion.
- Cursor spotlight writes directly to a DOM node via `requestAnimationFrame`
  instead of triggering React re-renders on every mouse move.
- All animations use `transform`/`opacity` (GPU-friendly) rather than
  layout-triggering properties.
- Everything above respects `prefers-reduced-motion`.

That said, an actual Lighthouse score depends on your hosting, image
assets, and network conditions at deploy time — I can't certify a number
without running an audit against the live, deployed site. Run
`npm run build && npm run preview` and audit that build in Chrome DevTools
once it's hosted to get a real number, and let me know if it comes in
under 95 anywhere — happy to dig into the specific bottleneck.

## Customizing

- **Contact info & socials** — `src/data/socials.js`
- **Skills & proficiency** — `src/data/skills.js`
- **Projects** — `src/data/projects.js`. Add a `demo` URL to show a "Live
  Demo" button on that card; leave it `null` to hide it. `code` currently
  points at your GitHub profile — swap in real per-repo URLs once available.
  For a team project, set `isTeamProject: true` and add a `contributions`
  array (replaces the feature checklist with your personal contributions)
  and an optional `codeLabel` (defaults to "Team Repository").
- **Colors** — background is `#0B1120` (`bg-base` in `tailwind.config.js`);
  accent gradients are blue → cyan throughout via Tailwind utility classes.

## Contact Form Setup (EmailJS)

The contact form is fully wired to send real email via
[EmailJS](https://www.emailjs.com/) — client-side only, no backend server
needed. It validates the form, shows a loading state while sending, and
shows distinct success/error states (`src/components/Contact.jsx`,
`src/lib/validateContactForm.js`).

**1. Create an EmailJS account**
Go to [emailjs.com](https://www.emailjs.com/) and sign up. The free tier
covers 200 emails/month, which is plenty for a portfolio.

**2. Connect Gmail as an Email Service**
- In the dashboard, go to **Email Services → Add New Service**.
- Choose **Gmail**, then connect the account you want messages delivered to:
  **muzaffersyed839@gmail.com** (this is a Google OAuth connection — EmailJS
  never sees your password).
- After connecting, copy the **Service ID** shown (looks like `service_abc1234`).

**3. Create an Email Template**
- Go to **Email Templates → Create New Template**.
- Set the **To Email** field to `muzaffersyed839@gmail.com` (hardcode it —
  don't rely on a template variable here, so mail always lands in your
  inbox even if the form payload is ever tampered with).
- Set **From Name** to `{{from_name}}` and **Reply To** to `{{from_email}}`
  so you can hit "Reply" directly from Gmail.
- In the template body, use these variables (they match exactly what the
  form sends):
  ```
  New message from {{from_name}} ({{from_email}})

  {{message}}
  ```
- Save, then copy the **Template ID** (looks like `template_xyz5678`).

**4. Get your Public Key**
- Go to **Account → General** (or **API Keys**).
- Copy your **Public Key** — this is safe to expose in frontend code by
  design; EmailJS's rate limiting and domain restrictions are what actually
  protect your quota, not secrecy of this key.

**5. Add the credentials to your project**
```bash
cp .env.example .env
```
Then edit `.env` and fill in the three values from steps 2–4:
```
VITE_EMAILJS_SERVICE_ID=service_abc1234
VITE_EMAILJS_TEMPLATE_ID=template_xyz5678
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```
Restart the dev server after editing `.env` — Vite only reads env files on
startup.

**6. (Recommended) Restrict the key to your domain**
In EmailJS, under **Account → Security**, add your deployed domain (and
`localhost` for local testing) to the allowed origins list, so the public
key can't be used to send mail from anywhere else.

**7. Test it**
Run `npm run dev`, fill out the form, and submit. You should see the
loading spinner, then the success state, and an email should land in
muzaffersyed839@gmail.com within a few seconds. If something's
misconfigured, the form shows a red error banner with a "Dismiss and try
again" action instead of failing silently — check that message first, it
usually names the problem directly (e.g. "The service ID not found").

If you deploy this (Vercel, Netlify, etc.), add the same three
`VITE_EMAILJS_*` variables in your host's environment variable settings —
`.env` itself is git-ignored and won't be deployed with your code.

## Notes

- `.env` is git-ignored (see `.gitignore`) — never commit real EmailJS keys.
  `.env.example` is the template that's safe to commit.
