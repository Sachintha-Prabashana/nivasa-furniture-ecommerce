# Project Directory Structure

This document explains the purpose of each directory in the `src` folder of the frontend application. Maintaining a consistent directory structure helps keep the project scalable, readable, and easy to navigate.

## `src/` (Source Root)
The root directory for all the React application code.

### 1. `assets/`
Stores static assets that are imported directly into your React components.
*   **Use for**: Images, fonts, SVG icons, and any static files processed by the build tool (Vite).
*   *Example*: `hero.png`, `logo.svg`

### 2. `components/`
Contains all the reusable React components used across the application. This is further divided into sub-folders based on their purpose:

*   **`ui/`**: 
    *   **Purpose**: "Dumb" or presentational components. These components usually don't have their own state or side-effects and are highly reusable. They form the building blocks of the UI.
    *   *Examples*: `Button.tsx`, `Input.tsx`, `Modal.tsx`, `Table.tsx`
*   **`common/`**: 
    *   **Purpose**: Shared components that are a bit more complex or are used globally across different pages. They might contain some layout logic or specific features.
    *   *Examples*: `Loading.tsx` (a global loading spinner), `ErrorMessage.tsx`, `Header.tsx`, `Footer.tsx`

### 3. `layouts/`
Layout components act as wrappers for different parts of the application. They define the structural template (like navigation bars and sidebars) so that the pages themselves only need to render the main content.
*   **Use for**: Shared layout structures.
*   *Examples*: 
    *   `AdminLayout.tsx` (might include an admin sidebar and a top bar)
    *   `UserLayout.tsx` (might include a standard navigation menu and a footer)

### 4. `pages/`
Contains the "Route-level" components. Each file in this directory usually corresponds to a specific URL route in the application. They import components from the `components/` directory to build the final page view.

*   **`auth/`**:
    *   **Purpose**: Pages related to authentication and authorization.
    *   *Examples*: `Login.tsx`, `Register.tsx`, `ForgotPassword.tsx`
*   **`user/`**:
    *   **Purpose**: Pages that belong to a standard logged-in user or customer.
    *   *Examples*: `Dashboard.tsx` (user's home view), `Profile.tsx`, `Settings.tsx`
*   **`admin/`**:
    *   **Purpose**: Administrative pages that are only accessible by users with admin privileges.
    *   *Examples*: `Dashboard.tsx` (analytics and overview), `Users.tsx` (managing users), `Employees.tsx`, `Payments.tsx`, `Reports.tsx`
