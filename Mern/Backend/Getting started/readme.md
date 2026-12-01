# Backend Development with Node.js and Express

## 1. Initialize a Node.js Application

First, we need to initialize a Node.js project.

```bash
npm init -y
```
Or, using pnpm:

```bash
pnpm init
```

**Why are we doing this?**

- It creates a `package.json` file in the root directory of our project.
- `package.json` stores important information about our application, such as its name, version, scripts, dependencies, and project configuration.
- It allows npm or pnpm to keep track of the packages installed in our project.

**What is `-y`?**

The `-y` flag automatically answers yes to all the initialization questions and creates `package.json` with default values.

> Note: `npm init -y` supports the `-y` flag. For pnpm, use `pnpm init` and follow the prompts, or create the package file with `npm init -y` if needed.

---

## 2. Install Express.js

Now, let's install Express.js.

```bash
npm install express
```

Or, using pnpm:

```bash
pnpm add express
```

**Why are we doing this?**

- Node.js provides the runtime environment to execute JavaScript outside the browser.
- However, building a web server directly using Node.js's built-in HTTP module requires writing more boilerplate code.
- Express.js is a lightweight web framework built on top of Node.js that simplifies server-side development.
- It helps us create servers, define API routes, handle HTTP requests and responses, and implement middleware.

**What happens after installation?**

- Express gets downloaded into the `node_modules` directory.
- Express is added to the `dependencies` section of `package.json`.
- The `package-lock.json` (npm) or `pnpm-lock.yaml` (pnpm) file records the dependency versions.

### 2.1 Import Express into the Application

Before using Express, we need to import it into our JavaScript file.

**Using CommonJS:**

```javascript
const express = require('express');
```

**Using ES Modules:**

```javascript
import express from 'express';
```

**Why are we doing this?**

Installing a package makes it available in our project, but we still need to import it into the file where we want to use it.

- `require()` is the CommonJS module system.
- `import` is the ES Module (ESM) system.

Both allow us to access functionality exported by other modules or packages.

> Note: To use ES Modules with Node.js, configure `"type": "module"` in `package.json`, or use the `.mjs` extension. CommonJS is the default when no other module configuration applies.

### 2.2 Create an Express Application

After importing Express, we need to initialize an Express application.

```javascript
const app = express();
```

**Why are we doing this?**

- `express` is a function exported by the Express package.
- Calling `express()` creates an Express application instance.
- We store this instance in the `app` variable.
- We use `app` to configure our server, define routes, register middleware, and handle HTTP requests.

For example:

```javascript
app.get('/', (req, res) => {
    res.send('Hello World!');
});
```

Here:
- `app.get()` defines a GET route.
- `/` is the route path.
- `req` represents the incoming HTTP request.
- `res` represents the HTTP response.
- `res.send()` sends a response back to the client.

---

## 3. Install and Configure dotenv

Now, let's install dotenv.

```bash
npm install dotenv
```

Or, using pnpm:

```bash
pnpm add dotenv
```

**Why are we doing this?**

While developing backend applications, we often need to store sensitive or environment-specific information, such as:

- Database connection URLs
- API keys
- JWT secrets
- Port numbers
- Third-party service credentials

We should avoid hardcoding these values directly into our source code.

`dotenv` is a package that loads environment variables from a `.env` file into `process.env`.

### 3.1 Create a .env File

Create a file named `.env` in the root directory of your project.

Example:

```env
PORT=3000
DATABASE_URL=mongodb://localhost:27017/mydatabase
JWT_SECRET=my_secret_key
```

**Why are we doing this?**

- It separates configuration from application code.
- It makes it easier to change configuration between development and production environments.
- It helps prevent sensitive values from being directly exposed in source code.

### 3.2 Configure dotenv in the Application

We need to load the environment variables before accessing them.

**Using CommonJS:**

```javascript
require('dotenv').config();
```

**Using ES Modules:**

```javascript
import 'dotenv/config';
```

**Why are we doing this?**

- `dotenv.config()` reads the `.env` file.
- It loads the variables into `process.env`.
- We can now access them anywhere in our application.

For example:

```javascript
const PORT = process.env.PORT || 5000;
```

Here, Node.js first checks whether `PORT` exists in the environment variables. If it doesn't, it uses `5000` as the default value.

### 3.3 Important Security Practice

Never push your `.env` file to GitHub because it may contain sensitive credentials.

Add the following to your `.gitignore` file:

```gitignore
node_modules/
.env
```

This prevents Git from tracking your environment file and the installed dependencies directory.

