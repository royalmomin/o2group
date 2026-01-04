# O2 Group Corporate Portal

A high-performance, responsive, and SEO-friendly multi-company corporate landing website and management system. Designed for the **O2 Group**, this portal centralizes the presence of various group entities including Jeet Biri Mfg., O2 Industries, O2 Hospitals, O2 Public School, and O2 Chemicals.

## 🌟 Key Features

### Public Facing Site
- **Multi-Entity Landing**: A dynamic hero slider and specialized sections for each group company.
- **MD Memorial Section**: A sophisticated tribute section for the Founding Managing Director with toggleable visibility.
- **Career Portal**: A centralized job board where candidates can view openings and apply directly.
- **Unified Contact Hub**: Entity-specific contact details and a global inquiry form.
- **Responsive Design**: Optimized for mobile, tablet, and desktop using Tailwind CSS.

### Admin Dashboard (CMS)
- **Secure Access**: Firebase-powered authentication for admin users.
- **Company Manager**: Full CRUD operations for managing group entities and their external links.
- **Job & Applicant Tracking**: Post new vacancies and manage incoming applications with status tracking.
- **Resume Generation**: Automated PDF resume generation for candidates directly from the dashboard.
- **MD Profile Control**: Edit memorial messages, quotes, and toggle the section's visibility on the home page.
- **Inquiry Management**: Real-time view of customer inquiries sent via the contact page.

## 🛠 Tech Stack

- **Frontend**: React (v19), Tailwind CSS, Framer Motion (animations), Lucide Icons.
- **Authentication**: Firebase Auth.
- **Backend**: Node.js & Express.
- **Database**: MySQL (with `schema.sql` provided).
- **Persistence**: Hybrid API service with automatic **LocalStorage Fallback** (Demo Mode).
- **Utilities**: jsPDF for document generation.

## 🚀 Getting Started

### 1. Prerequisites
- Node.js installed.
- MySQL Server (for production mode).
- A Firebase project for authentication.

### 2. Frontend Setup
The frontend is built as an ES6 module application.
- Open `index.html` in a local development server.
- Ensure the Firebase config in `index.html` matches your project settings.

### 3. Backend Setup (Production)
To enable live MySQL storage:
1. Navigate to the `/server` directory.
2. Update the database credentials in `server/index.js`.
3. Run the SQL commands in `schema.sql` (if provided) or allow the server to auto-generate tables on first run.
4. Start the server:
   ```bash
   node server/index.js
   ```
5. The frontend will automatically detect the backend on port 5000 and switch from **Demo Mode** to **Live Mode**.

### 4. Demo Mode
If no backend is detected, the application operates in **Demo Mode**. All changes made in the Admin Panel will persist in the browser's `localStorage`. This is ideal for static hosting or client presentations.

## 📁 Project Structure

- `index.tsx`: Main entry point.
- `App.tsx`: Routing and layout orchestration.
- `services/api.ts`: Centralized API logic with dual-mode persistence.
- `constants.ts`: Initial data and mock content.
- `components/`: Modular UI components (Navbar, Hero, Admin Dashboard, etc.).
- `types.ts`: TypeScript interfaces for the entire ecosystem.

## ⚖️ License
© 2024 O2 Group. All rights reserved.
