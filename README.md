# Avelia Health — Private Medical Clinics & Preventive Care (Canada)

Static multi-page web application for **Avelia Health**, a Canadian private preventive healthcare network, built with semantic HTML, modular CSS, and vanilla JavaScript. Ready for zero-config static hosting on **Vercel**.

## Pages Included
- `index.html` — Homepage (Hero, Smart Appointment Finder, 8 Departments, Specialists Carousel, Medical Services, 3D Diagnostics, Care Journey, 5 Canadian Clinics, Memberships, Health Journal, FAQ)
- `department.html` — Individual Medical Department pages (`?dept=...`)
- `doctor.html` — Individual Specialist profiles (`?id=...`) with interactive Calendar & Time-Slot picker
- `service.html` — Individual Medical Service pages (`?type=...`) with filterable CAD clinical fee tables
- `location.html` — Individual Canadian Clinic Hub pages (`?city=...`) with embedded OpenStreetMap
- `article.html` — Individual Health Journal editorial articles (`?slug=...`)
- `corporate.html` — For Employers / Corporate B2B page with interactive CAD subscription calculator
- `design-system.html` — Interactive Brand & UI Design System documentation
- `assets.html` — Brand Assets Library (logos, photography, 3D assets)

## Deploy on Vercel
This repository is pre-configured with `vercel.json` for static deployment on Vercel:
1. Import the repository in [Vercel](https://vercel.com/new).
2. Leave **Framework Preset** as `Other`, **Build Command** empty, and **Output Directory** as `.` (root).
3. Click **Deploy**.
