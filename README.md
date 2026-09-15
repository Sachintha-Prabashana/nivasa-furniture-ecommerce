<div align="center">
  <h1>🪑 Nivasa Furniture</h1>
  <p><strong>Modern e-commerce platform for categorized furniture browsing, cart management, and ordering.</strong></p>
  <p>🌐 <strong>Live Demo:</strong> <a href="https://nivasa-furniture-ecommerce-2pry3f0vw-my-org5.vercel.app/">https://nivasa-furniture-ecommerce.vercel.app/</a></p>
  
  [![React](https://img.shields.io/badge/React-19.2-blue.svg?style=for-the-badge&logo=react)](https://reactjs.org/)
  [![Vite](https://img.shields.io/badge/Vite-8.2-646CFF.svg?style=for-the-badge&logo=vite)](https://vitejs.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6.svg?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
  [![Firebase](https://img.shields.io/badge/Firebase-12.18-FFCA28.svg?style=for-the-badge&logo=firebase)](https://firebase.google.com/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.3-38B2AC.svg?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
</div>

<br />

## ✨ Features

- **Modern UI/UX**: Built with Tailwind CSS and framer-motion for beautiful aesthetics and smooth micro-interactions.
- **Product Discovery**: Browse by categories, view detailed product information, and discover new furniture easily.
- **Cart Management**: Add, remove, and update quantities of items seamlessly. State managed with Zustand.
- **Checkout Process**: Streamlined checkout system supporting Cash-on-Delivery (COD).
- **Authentication**: Secure user login and registration powered by Firebase Auth.
- **Admin Dashboard**: Dedicated portal for administrators to manage products, categories, and orders.
- **Optimized Performance**: Fast loading times and responsive design using Vite and React Query.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS, DaisyUI, Lucide React (Icons)
- **State Management**: Zustand (Global state), React Query (Server state)
- **Forms & Validation**: React Hook Form, Zod
- **Backend & Database**: Firebase (Auth, Firestore, Storage)
- **Animations**: Framer Motion

---

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### 📋 Prerequisites

- **Node.js**: Ensure you have Node.js installed (v18+ recommended).
- **Firebase Project**: You need a Firebase project with Authentication, Firestore Database, and Storage enabled.

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Sachintha-Prabashana/nivasa-furniture-ecommerce.git
cd nivasa-furniture-ecommerce/code/frontend
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Environment Configuration

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and fill in your Firebase configuration credentials:
   ```env
   VITE_APP_NAME="Nivasa"

   # Firebase Configuration
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

### 4️⃣ Seed Initial Data (Optional but Recommended)

To populate your Firestore database with initial mock data (categories, products, admin users):

```bash
npm run seed
```

**Admin Credentials (after seeding):**
- **Email:** `admin@nivasa.lk`
- **Password:** `Admin@1234`

### 5️⃣ Run the Development Server

Start the local development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

---

## 🏗️ Project Structure

```text
code/frontend/
├── src/
│   ├── assets/       # Static assets like images and global styles
│   ├── components/   # Reusable UI components
│   ├── config/       # Firebase and other configurations
│   ├── controllers/  # Firebase data access layer
│   ├── hooks/        # Custom React hooks
│   ├── layouts/      # Page layout components
│   ├── pages/        # Route components (Home, Products, Admin, Auth)
│   ├── providers/    # Context providers
│   ├── routes/       # React Router setup
│   ├── seed/         # Database seeding scripts
│   ├── services/     # API/external service integrations
│   ├── stores/       # Zustand state stores
│   ├── types/        # TypeScript interfaces and types
│   └── validation/   # Zod schemas for form validation
├── .env.example      # Environment variables template
├── index.html        # App entry point
├── package.json      # Dependencies and scripts
└── vite.config.ts    # Vite configuration
```

---

## 📦 Build for Production

To create a production-ready build, run:

```bash
npm run build
```

This will generate a `dist` folder containing the optimized static files, ready to be deployed to platforms like Vercel, Netlify, or Firebase Hosting.

To preview the production build locally:

```bash
npm run preview
```

---

<div align="center">
  <p>Built with ❤️ for modern furniture commerce.</p>
</div>
