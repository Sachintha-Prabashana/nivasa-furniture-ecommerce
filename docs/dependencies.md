# Project Dependencies Guide

This document explains the purpose of each package used in this project, categorized by standard dependencies (required for the app to run) and development dependencies (used only during development).

## Dependencies (Production)

These packages are bundled with your application and are necessary for it to function in a production environment.

### Core Framework
*   **`react` & `react-dom`**: The core libraries for building user interfaces. React manages the component state and logic, while react-dom handles rendering those components into the browser's DOM.
    *   *Example*: Creating a `Button` component and rendering it on the screen.

### Routing
*   **`react-router-dom`**: Handles navigation and routing in a React web application. It allows you to create multi-page experiences within a single-page app.
    *   *Example*: Navigating from the Home page (`/`) to a Product Details page (`/product/123`) without reloading the browser.

### State Management & Data Fetching
*   **`zustand`**: A small, fast, and scalable state management library. It is used to manage global state across the application without the boilerplate of Redux.
    *   *Example*: Storing the user's shopping cart items so they can be accessed from the navigation bar and the checkout page.
*   **`@tanstack/react-query`**: A powerful library for fetching, caching, and updating asynchronous data.
    *   *Example*: Fetching the list of furniture products from an API. It handles loading states, error states, and caches the result so you don't refetch unnecessarily when switching tabs.

### Forms & Validation
*   **`react-hook-form`**: A library for managing form state with minimal re-renders, making forms highly performant.
    *   *Example*: Handling the user inputs on a checkout or contact form.
*   **`zod`**: A TypeScript-first schema declaration and validation library. Used to define the shape of your data and ensure it's correct.
    *   *Example*: Ensuring a user's password is at least 8 characters long before submitting a form.
*   **`@hookform/resolvers`**: Acts as a bridge between `react-hook-form` and validation libraries like `zod`, allowing them to work together seamlessly.

### Styling & UI
*   **`tailwindcss`**: A utility-first CSS framework for rapidly building custom user interfaces directly in your markup.
    *   *Example*: Using classes like `flex items-center text-blue-500` to style a component without writing custom CSS.
*   **`@tailwindcss/vite`**: A plugin that integrates Tailwind CSS seamlessly into the Vite build process.
*   **`lucide-react`**: A library providing a collection of beautiful and consistent SVG icons as React components.
    *   *Example*: Displaying a magnifying glass icon next to a search bar (`<Search />`).
*   **`embla-carousel-react` & `swiper`**: Both are popular libraries for creating touch-enabled carousels and sliders. (Note: Having both might be redundant, consider picking one for your sliders).
    *   *Example*: Creating a swipeable gallery of images for a furniture product.
*   **`motion`**: An animation library (often Framer Motion) used to create fluid animations and transitions for React components.
    *   *Example*: Animating a modal sliding in from the bottom of the screen.

---

## DevDependencies (Development)

These packages are only needed while you are actively developing the application. They do not get included in the final production build.

### Build Tooling
*   **`vite`**: A modern, blazing-fast frontend build tool and development server. It provides instant server start and lightning-fast hot module replacement (HMR).
*   **`@vitejs/plugin-react`**: The official Vite plugin for React, providing fast refresh and JSX compilation.
*   **`typescript`**: Adds static typing to JavaScript, helping to catch errors early during development before the code is even run.

### Linting & Code Quality
*   **`eslint`**: A tool for identifying and reporting on patterns found in JavaScript code, ensuring code consistency and preventing bugs.
*   **`@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `typescript-eslint`**: A collection of plugins and configurations for ESLint to understand React syntax, enforce Rules of Hooks, and support TypeScript validation.

### TypeScript Definitions
*   **`@types/node`, `@types/react`, `@types/react-dom`**: These packages provide TypeScript type definitions for Node.js APIs and React, enabling autocomplete and type checking in your editor.

### UI Components (Dev)
*   **`daisyui`**: A popular plugin for Tailwind CSS that provides pre-designed UI components (like buttons, cards, modals) using Tailwind classes. Interestingly, it's in `devDependencies`, which means it might be used to generate styles at build time, though it's often placed in standard dependencies.
