# Project Dependencies & Setup Guide

## 1. Dependencies Used in This Project

The following libraries and tools are used in this project:

| Dependency | Purpose |
|---|---|
| Vite | Frontend build tool and development server |
| React | JavaScript library for building user interfaces |
| Tailwind CSS | Utility-first CSS framework for styling |
| Axios | Promise-based HTTP client for making API requests |

---

## 2. Steps to Install and Configure Dependencies

### Step 1: Create a Vite Project

First, create a new project using Vite.

```bash
pnpm create vite
```

Follow the instructions:
1. Enter your project name.
2. Select React as the framework.
3. Select JavaScript or TypeScript according to your preference.

Navigate into the project directory:

```bash
cd project-name
```

Install the initial project dependencies:

```bash
pnpm install
```

**Why are we doing this?**

- Vite provides a fast development environment.
- It starts a local development server and provides Hot Module Replacement (HMR).
- It bundles and optimizes application files for production builds.

### Step 2: Install Tailwind CSS

Install Tailwind CSS along with its Vite plugin.

```bash
pnpm add tailwindcss @tailwindcss/vite
```

**Why are we doing this?**

- Tailwind CSS is a utility-first CSS framework.
- It allows us to style components directly using utility classes instead of writing separate CSS rules for every element.
- The `@tailwindcss/vite` package integrates Tailwind CSS with Vite.

For example:

```jsx
<div className="flex justify-center items-center p-4">
    <h1 className="text-2xl font-bold text-blue-500">
        Hello World!
    </h1>
</div>
```

### Step 2.1: Configure Tailwind CSS in Vite

Open `vite.config.js` and configure the Tailwind CSS plugin.

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
    ],
})
```

**Why are we doing this?**

- Vite uses plugins to extend its functionality.
- The `@tailwindcss/vite` plugin integrates Tailwind CSS into the Vite build process.
- It processes Tailwind utility classes and generates the required CSS.

### Step 2.2: Import Tailwind CSS

Open your main CSS file (usually `src/index.css`) and add:

```css
@import "tailwindcss";
```

**Why are we doing this?**

This imports Tailwind CSS into our application so that its utility classes can be used throughout our React components.

### Step 3: Install Axios

Install Axios using pnpm.

```bash
pnpm add axios
```

**Why are we doing this?**

Axios is a promise-based HTTP client used to communicate with backend servers and APIs.

It allows us to:
- Send GET requests to retrieve data.
- Send POST requests to create resources.
- Send PUT/PATCH requests to update resources.
- Send DELETE requests to remove resources.
- Handle API responses and errors using Promises or async/await.

### Step 3.1: Import Axios into the Application

Import Axios into the component or JavaScript file where API requests are required.

```javascript
import axios from 'axios';
```

**Example: Making a GET Request**

```javascript
const getUsers = async () => {
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');

        console.log(response.data);
    } catch (error) {
        console.error('Error fetching users:', error);
    }
};
```

**Understanding the code:**

- `axios.get()` sends an HTTP GET request to the specified URL.
- `await` waits for the API response.
- `response.data` contains the response body returned by the server.
- `try...catch` handles errors that may occur during the request.

---

## 3. Start the Development Server

After installing and configuring all dependencies, start the Vite development server.

```bash
pnpm dev
```

Vite will provide a local URL (usually `http://localhost:5173/`) where you can access your application.

To create a production build:

```bash
pnpm build
```

To preview the production build locally:

```bash
pnpm preview
```

---

## 4. Important Commands Reference

| Command | Purpose |
|---|---|
| `pnpm create vite` | Create a new Vite project |
| `pnpm install` | Install project dependencies |
| `pnpm add tailwindcss @tailwindcss/vite` | Install Tailwind CSS |
| `pnpm add axios` | Install Axios |
| `pnpm dev` | Start development server |
| `pnpm build` | Generate production build |
| `pnpm preview` | Preview production build |

