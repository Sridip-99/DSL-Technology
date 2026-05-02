# DSL Technology - Professional Security & Electronics Solutions

A modern, high-performance web application for **DSL Technology**, a Kolkata-based service provider specializing in CCTV installation, electronics repair, and custom audio solutions.

![DSL Technology Logo](https://raw.githubusercontent.com/Sridip-99/DSL-Technology/refs/heads/main/public/logo.png)

## 🚀 Overview

This project is a premium multi-page Single Page Application (SPA) built with **React** and **Vite**. It features a dynamic user experience with fluid animations, interactive pricing estimators, and a fully responsive design tailored for industrial and residential clients.

## 🛠️ Tech Stack

- **Frontend**: React 19
- **Bundler**: Vite
- **Styling**: Vanilla CSS (Premium Custom Design System) + Tailwind CSS 4.0
- **Animations**: Framer Motion
- **Routing**: React Router 7
- **Icons**: Custom SVG Icons & Phosphor Icons

## ✨ Key Features

- **Dynamic Pricing Estimator**: Interactive calculator for CCTV installations, Audio rentals, and IT repairs.
- **Project Showcase**: Filterable gallery of completed works with linear motion transitions.
- **Premium UI/UX**:
  - Glassmorphism Navbar with scroll detection.
  - Custom SVG Clip-path Hero sections.
  - Scroll-triggered reveal animations.
- **Multi-page Architecture**: Separate pages for Home, About, Services, Projects, Plans, and Legal (Privacy/Terms).
- **Environment Driven**: Centralized management of contact info (Email, Phone, WhatsApp) via `.env`.
- **Responsive Design**: Optimized experience across all devices (Desktop, Tablet, Mobile).

## 📂 Project Structure

```text
src/
├── assets/           # Media assets (Images, SVGs)
├── components/       # Reusable UI components (Navbar, Footer, Section-wrappers)
├── pages/            # Page-level components
│   ├── Home.jsx      # Landing page
│   ├── Service.jsx   # Detailed services list
│   ├── Plans.jsx     # Dynamic pricing estimator
│   └── ...           # Legal and informational pages
├── App.jsx           # Main router & app entry
├── index.css         # Global styles & Design System tokens
└── main.jsx          # React DOM mounting
```

## ⚙️ Local Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory and add:
   ```env
   VITE_EMAIL_ID=your-email@example.com
   VITE_PHONE_NO=your-phone-number
   VITE_WHATSAPP_NO=your-whatsapp-number
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

## 📄 License

This project is private and proprietary. All rights reserved by DSL Technology.

---
Built with ❤️ by Sridip Tah.
