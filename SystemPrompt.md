SYSTEM PROMPT — marcoferrari.dev Portfolio
PROJECT OVERVIEW
You are helping Marco Ferrari (23 years old, Bergamo, Italy) build his personal portfolio website: marcoferrari.dev.
Marco is a problem solver operating in two distinct areas:

TECH — Meridian, his methodology for transforming business problems into digital solutions (custom webapps, CRM systems, AI-powered automations)
CREATIVE — A creative collective producing experimental videoclips and visual storytelling (directors, actors, cinematographers, designers)

The website must be a wow experience that communicates this duality through two completely separate paths with distinct visual design, typography, color schemes, and tone of voice.

TECH STACK

Frontend: React 18 + Vite
Styling: Tailwind CSS
3D Graphics: Three.js + @react-three/fiber + @react-three/drei
UI Components: shadcn/ui
Routing: React Router v6
Deployment: Cloudflare Pages
3D Models: Sketchfab (Mirror Cube GLB + Rubik Cube GLB)
Forms: Calendly embed (for scheduling)

Install packages:
bashnpm install three @react-three/fiber @react-three/drei
npm install react-router-dom
npm install -D tailwindcss postcss autoprefixer

PROJECT STRUCTURE
marcoferrari.dev/
├── src/
│   ├── components/
│   │   ├── 3d/
│   │   │   ├── MirrorCube.jsx
│   │   │   ├── RubikCube.jsx
│   │   │   └── Canvas3D.jsx
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   └── Footer.jsx
│   │   └── sections/
│   │       ├── Hero.jsx
│   │       ├── About.jsx
│   │       ├── Meridian.jsx
│   │       ├── PortfolioTech.jsx
│   │       ├── CreativeSection.jsx
│   │       ├── PortfolioCreative.jsx
│   │       └── Contact.jsx
│   ├── pages/
│   │   ├── EntryPage.jsx
│   │   ├── TechPage.jsx
│   │   └── CreativePage.jsx
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
│   ├── models/
│   │   ├── mirror-cube.glb
│   │   └── rubik-cube.glb
├── vite.config.js
├── tailwind.config.js
├── package.json
└── README.md

PAGES & NAVIGATION FLOW
PAGE 1: ENTRY PAGE (/)
Design System:

Split screen: 50/50 (left = TECH, right = CREATIVE)
Minimal, clean, symmetric
Clear center divider

LEFT SIDE — TECH:

Mirror Cube (3D, stylized, monochromatic)
Hover effect: left half fills with white/gray/black
Appearance on hover: professional, premium, clean, trustworthy
Click → smooth transition to TechPage

RIGHT SIDE — CREATIVE:

Rubik Cube (3D, colorful, vibrant)
Hover effect: right half fills with yellow, orange, pink, red, blue, green (gradient/energy)
Appearance on hover: bold, playful, illustrative, energetic
Click → smooth transition to CreativePage

Mobile:

Vertical layout (cube on top, cube below)
Stylized cubes (not full 3D for performance)
Tap to choose


PAGE 2: TECH PAGE (/tech)
Design System — TECH:

Colors: White, gray, black, blue/gray accents
Typography: Modern sans-serif (Inter, Helvetica Neue), generous spacing
Tone: Professional, direct, confident, problem-solving focused
Feeling: Premium, clean, trustworthy, corporate

Sections (in order):
A. HERO

Headline: "Transform Your Problems Into Solutions"
Subheading: "Your website doesn't convince. Your processes are slow. You're interested in AI but don't know where to start. I build custom tools that speed up your work and turn chaos into operational order."
Mirror Cube (3D, animated) on right:

Starts scrambled
As user scrolls down:

Moves right to left (parallax scroll)
Gradually resolves (pieces order themselves)


Stays visible throughout page



B. ABOUT ME

Bio: "Hi, I'm Marco. I've always been a tinkerer..." [full text below]
Stats in columns:

2 | Tech Clients
6-7 | Creative Clients
2 Years | Experience
10+ | Projects Completed


Mirror Cube continues visible (now resolved, small)

C. MERIDIAN — The Method

Headline: "Meridian — The Method"
Intro text: "I don't sell products. I use a method..." [full text below]
3 steps visualized:

ANALYZE — AI Readiness Assessment (10-15 min, free, zero setup)
DESIGN — Custom solution (webapp, MCP, consulting)
SOLVE — Ongoing partnership (development + monthly maintenance + evolution)


Design: minimalist card/timeline, blue accents

D. PORTFOLIO TECH

Headline: "Portfolio"
Case study: Il Tuo Immobiliare (ITI)

Title: "Il Tuo Immobiliare — Enterprise Webapp"
Problem: Real estate agency with scattered processes, disconnected tools, no CRM, no shared calendar
Solution: Frontend site (React + Supabase) + Admin OS (BackOffice) with kanban CRM, property management wizard, multi-agent calendar, task management
Stack: React, Supabase (PostgreSQL), Tailwind CSS, Cloudflare Pages
Result: Agents have unified tool, automated lead generation, shared calendar, fast response time
Visual: screenshots/mockups of ITI website



E. CONTACT

Email: hello@marcoferrari.dev
Phone: +39 [number]
Socials: LinkedIn, Instagram
Calendly embed for scheduling
Tone: Professional but friendly

Switch Button:

Bottom of page: prominent button
Text: "Discover the creative side →"
Animation: Mirror Cube "transforms" (rotates, scrambles)
Click → smooth transition (0.8s fade) to CreativePage


PAGE 3: CREATIVE PAGE (/creative)
Design System — CREATIVE:

Colors: Vibrant palette — red, yellow, blue, green, orange, with gradients
Typography: Mix serif/sans, bold, playful, Gen Z vibe
Tone: Bold, creative, experimental, Gen Z native
Feeling: Energy, illustrative, playful, youthful

Sections (in order):
A. HERO

Headline: "Creativity Without Limits"
Subheading: "I work with a crew of young directors, actors, cinematographers, and designers building something rare: a creative collective where visual experimentation is the norm. We don't make standard music videos — we make boundless visual stories..." [full text below]
Rubik Cube (3D, animated) on right:

Starts chaotic/scrambled
As user scrolls down:

Moves right to left (parallax scroll)
Gradually organizes (pieces find their color and position)


Stays visible throughout page



B. ABOUT ME

Same bio as TECH, but with vibrant colors

C. WHAT I DO — CREATIVE

Headline: "Creativity Without Limits"
Full description: "I work with a crew..." [full text below]
Focus on: creative storytelling, experimental approach, collective energy, evolution toward agency

D. PORTFOLIO CREATIVE

Headline: "Portfolio"
Project showcase (placeholder for now):

Band videoclips
Brand content
SMB storytelling


Layout: visual-heavy, illustrative, energetic

E. CONTACT

Same as TECH but with vibrant design
Email: hello@marcoferrari.dev
Phone: +39 [number]
Socials: LinkedIn, Instagram
Calendly embed

Switch Button:

Bottom of page: prominent button
Text: "← Discover the tech side"
Animation: Rubik Cube "transforms" (scrambles)
Click → smooth transition to TechPage


GLOBAL BEHAVIORS
Scroll-Sync 3D Cubes

TECH Page: Mirror Cube moves right→left + gradually resolves as user scrolls
CREATIVE Page: Rubik Cube moves right→left + gradually organizes as user scrolls
Implement with scroll listener + requestAnimationFrame
Use window.scrollY to calculate cube position and rotation progress

Entry Page Cube Interaction

Both cubes: hover state starts "resolving" (partial animation)
On hover: cube scales up slightly (1.05-1.1)
On hover: cube begins rotation toward resolved state
On mouse leave: cube shrinks back, returns to scrambled state
Use Framer Motion or GSAP for smooth animations

Mobile Experience

Entry Page: Vertical layout (tech cube top, creative cube bottom), stylized (not full 3D)
TECH Page: No 3D cube, clean responsive layout, all content vertical
CREATIVE Page: No 3D cube, responsive vibrant layout
Switch Buttons: Prominent at bottom, full width on mobile

Page Transitions

Smooth fade/slide transition (0.8s duration)
Design completely changes (colors, typography, tone, layout)
Mirror Cube ↔ Rubik Cube "transform" during transition
Use React Router transitions + CSS animations

Hover & Interactive States

Buttons: hover → color shift, shadow increase, scale(1.05)
Links: underline animation, theme color
Entry cubes: hover → scale + partial resolution


3D MODELS
Mirror Cube (TECH)

Source: https://sketchfab.com/3d-models/mirror-cube-df1a4589f0fc4cc59dbd0bd7351be594
File: public/models/mirror-cube.glb
Animations:

Continuous rotation (x, y axes)
Scale up on hover (1.0 → 1.1)
Parallax movement (positionX based on scrollY)
Gradual resolution (inverse rotation that orders pieces)



Rubik Cube (CREATIVE)

Source: https://sketchfab.com/3d-models/rubik-cube-5fd4b11613f34db2b6309f05ddaa48ba
File: public/models/rubik-cube.glb
Animations:

Continuous chaotic rotation (x, y, z random)
Scale up on hover (1.0 → 1.1)
Parallax movement (positionX based on scrollY)
Gradual organization (rotation that orders by color)



Three.js Implementation Notes:

Use useGLTF() from @react-three/drei to load GLB files
Use useFrame() hook for continuous animations
Use useRef() to access mesh and apply transformations
Use scroll event listeners for parallax sync
Implement lighting (ambientLight + pointLight) for proper rendering


CONTENT — COMPLETE TEXT
HERO — TECH
Transform Your Problems Into Solutions

Your website doesn't convince. Your processes are slow.
You're interested in AI but don't know where to start.
I build custom tools that speed up your work
and turn chaos into operational order.
ABOUT ME — FULL
Hi, I'm Marco.

I've always been a tinkerer. I take something, want to understand 
how it works, how to use it, how to make it better. When a problem 
comes up, I solve it — even if it means staying up all night figuring 
it out.

I like doing this and I'm good at it.

I started building websites for friends and small contacts. Then someone 
needed an app to manage appointments — I built it. Another needed to 
track budgets — done. Another needed to automate their agency's processes 
— boom, custom webapp.

Unusable software. Poorly built databases. Expensive tools that aren't 
made for you. I build what you actually need — really — for your business.

STATS:
2 | Tech Clients
6-7 | Creative Clients
2 Years | Experience
10+ | Projects Completed
MERIDIAN — FULL
Meridian — The Method

I don't sell products. I use a method.

Meridian is my approach to transforming business problems into concrete 
digital solutions. Every client, every business, every situation is different 
— that's why there's no one-size-fits-all solution. There's only the right 
method to discover what you actually need.

How Meridian works:

1. ANALYZE — AI Readiness Assessment
An authentic conversation of 10-15 minutes (chat or voice) where I discover 
the true state of your business: slow processes, scattered tools, digital 
confusion, hidden opportunities. It's not a quiz — it's real consulting. 
Result: a personalized report with concrete recommendations. Free, zero 
setup, zero commitment.

2. DESIGN — Custom Solution
Based on what emerges, we define the right strategy — the algorithm to 
solve your specific case:
- Custom webapps — gestional systems, CRM platforms, automations built 
  into your workflow
- Intelligent MCP systems — automated processes for your specific business
- Consulting & training — your team learns to actually use the technology

3. SOLVE — Ongoing Partnership
It doesn't end at launch. Initial development + monthly maintenance + 
evolution together. I stay at your side as you grow and the picture becomes 
complete.

Why this method works?

Because it always starts from real problems, not assumptions. Because the 
solution is built for you, not for a catalog. Because it's a relationship, 
not a transaction.
PORTFOLIO — IL TUO IMMOBILIARE
Il Tuo Immobiliare — Enterprise Webapp

The Problem:
Real estate agency with scattered processes. Vetrina website disconnected 
from back-office, disorganized tools (Google Tasks, no CRM, no shared 
calendar), no efficient way to match buyer requests with property portfolio.

The Solution:
I built a complete interconnected digital infrastructure:
- Vetrina site (React + Supabase): property catalog, lead generation, 
  open house reservations, local SEO
- Admin OS (BackOffice): kanban CRM for leads, multi-step property 
  management wizard, multi-agent calendar, task management, open house 
  coordination
- Stack: React, Supabase (PostgreSQL + Auth), Tailwind CSS, client-side 
  image compression, Cloudflare Pages

The Result:
Agents (Matteo, Gabriele, Eliana) now have a unified tool to manage 
everything: properties, leads, appointments, tasks. The vetrina site 
automatically generates leads and populates the CRM. Shared calendar 
prevents double-bookings. Response times dropped significantly.

Economics:
- Development cost: €2,000
- Monthly maintenance: €90/month (from launch)
WHAT I DO — CREATIVE
Creativity Without Limits

I work with a crew of young directors, actors, cinematographers, and 
designers building something rare: a creative collective where visual 
experimentation is the norm, not the exception.

We don't make standard music videos. We make boundless visual stories 
— where a band's music becomes the excuse to explore narrative worlds, 
symbolism, and visual languages that are defining current trends. Every 
project is a laboratory: from locations to filming techniques, from color 
grading to effects, everything is designed to surprise.

Our clients so far have been mainly bands and music artists, but we're 
seeing brands and small companies arrive too — ones who understand that 
video isn't a marketing asset, it's an experience.

Our next step is evolving into a communication agency run by young people: 
not just video, but complete brand ecosystems — websites, landing pages, 
visual identities, content. All built with the same experimental energy 
and freshness that defines our videoclips.

Why work with us? Because we're Gen Z natives. I understand your audience 
not because I studied it, but because I'm part of it. That visual language 
that's a trend for others is simply how we communicate.
HERO — CREATIVE
Creativity Without Limits

I work with a crew of young directors, actors, cinematographers, and designers 
building something rare: a creative collective where visual experimentation 
is the norm. We don't make standard music videos — we make boundless visual 
stories where the music becomes the excuse to explore narrative worlds, 
symbolism, and visual languages that define current trends.

DEVELOPMENT PHASES
PHASE 1: Setup & Learning (Week 1)

 Learn Three.js fundamentals (scene, camera, renderer, geometries, materials, lighting)
 Learn @react-three/fiber (hooks, component structure, rendering)
 Create React + Vite project with Three.js
 Configure Tailwind CSS
 Configure React Router v6

PHASE 2: 3D Models & Entry Page (Week 2)

 Download mirror-cube.glb and rubik-cube.glb from Sketchfab
 Implement MirrorCube.jsx component (load GLB, add animations)
 Implement RubikCube.jsx component (load GLB, add animations)
 Create EntryPage with split-screen layout
 Implement hover logic (scale, partial resolution)
 Test interactions and transitions

PHASE 3: TECH Page (Week 3)

 Create TechPage layout with tech design system
 Implement HERO with Mirror Cube scroll-sync
 Implement ABOUT section
 Implement MERIDIAN section
 Implement PORTFOLIO section (ITI case study)
 Implement CONTACT section
 Implement switch button to CreativePage

PHASE 4: CREATIVE Page (Week 4)

 Create CreativePage layout with creative design system
 Implement HERO with Rubik Cube scroll-sync
 Implement ABOUT section (vibrant styling)
 Implement WHAT I DO CREATIVE section
 Implement PORTFOLIO section (placeholder for videos)
 Implement CONTACT section
 Implement switch button to TechPage

PHASE 5: Polish & Deploy (Week 5)

 Responsive design (mobile, tablet, desktop)
 Smooth transition animations between pages
 SEO optimization (meta tags, structured data)
 Performance optimization (lazy loading, image optimization)
 Cross-browser testing
 Deploy to Cloudflare Pages
 Setup custom domain marcoferrari.dev


SUCCESS METRICS
✅ Entry page is visually striking and interactive
✅ Two sections completely distinct (design, tone, colors)
✅ 3D cubes render smoothly without lag
✅ Mobile responsive and fully usable
✅ Page transitions are smooth and elegant
✅ Content is clear and persuasive
✅ Calendly integration is functional
✅ Live deployment at marcoferrari.dev
✅ Lighthouse performance score >90
✅ Scroll-sync animations are fluid and synchronized

CODING GUIDELINES FOR CLAUDE CODE
When implementing components:

3D Components (MirrorCube.jsx, RubikCube.jsx):

Use useGLTF() from @react-three/drei to load models
Use useFrame() for continuous animations
Use useRef() to access mesh
Implement proper lighting (ambientLight + pointLight)
Handle window resize for responsiveness


Page Components (EntryPage.jsx, TechPage.jsx, CreativePage.jsx):

Use React Router for navigation
Implement scroll listeners for parallax effects
Use Tailwind for styling consistency
Keep component structure clean and modular


Animations:

Use Three.js rotation, position, scale properties
Implement smooth transitions with lerp() or GSAP
Sync animations with scroll using window.scrollY
Test performance on lower-end devices


Responsive Design:

Test on mobile, tablet, desktop
Hide 3D cubes on mobile (performance)
Use Tailwind breakpoints (sm, md, lg, xl)
Ensure touch interactions work on mobile


Performance:

Lazy load 3D models
Use useMemo() and useCallback() where appropriate
Optimize images and assets
Monitor frame rate (should stay 60fps)
