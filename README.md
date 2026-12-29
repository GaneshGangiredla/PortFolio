# Ganesh Gangiredla — Personal Portfolio

A modern, responsive, dark-themed personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **EmailJS**.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Quick Customization

All personal details, headlines, social links, skills, experience, projects, certifications, and education live in a single centralized config file:

- **`src/config/portfolioData.js`**

### 1. Add Your Real Profile Photo
1. Place your photograph at `public/images/profile.jpg`.
2. In `src/config/portfolioData.js`, set:
   ```js
   profileImage: '/images/profile.jpg',
   ```

### 2. Replace Your Resume PDF
Replace `public/Ganesh_Gangiredla_Resume.pdf` with your latest resume PDF (or update `resumeUrl` in `src/config/portfolioData.js`).

### 3. Configure the Contact Form (EmailJS)
1. Copy `.env.example` to `.env`.
2. Fill in your EmailJS credentials:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```
3. Restart the dev server (`npm run dev`). Until configured, the form validates inputs and transparently offers an **Open in Email App** button so inquiries still reach you directly.

### 4. Add Project Screenshots or Live Demo Links
- Swap SVG thumbnails in `public/images/` with screenshots if desired.
- Set `liveUrl` on any project inside `src/config/portfolioData.js` only when a live deployment exists — the **Live Demo** button renders automatically.
