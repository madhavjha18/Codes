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

## 4. Install and Configure Mongoose

Install Mongoose in your backend project.

```bash
pnpm add mongoose
```

Or, using npm:

```bash
npm install mongoose
```

**Why are we doing this?**

- MongoDB is a NoSQL database that stores data in flexible, document-based structures.
- Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js.
- It provides a structured way to interact with MongoDB using JavaScript.
- It allows us to define schemas, create models, validate data, and perform database operations.

### 4.1 Import Mongoose into the Application

Import Mongoose into the file where you want to establish the database connection.

**Using CommonJS:**

```javascript
const mongoose = require('mongoose');
```

**Using ES Modules:**

```javascript
import mongoose from 'mongoose';
```

**Why are we doing this?**

We need to import Mongoose to access its methods and functionality, such as connecting to MongoDB, defining schemas, and creating models.

### 4.2 Create a MongoDB Connection

First, add your MongoDB connection string to the `.env` file.

```env
MONGO_URI=mongodb://127.0.0.1:27017/mydatabase
```

For MongoDB Atlas, use the connection string provided by your Atlas cluster instead.

Now, establish the database connection.

```javascript
import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

export default connectDB;
```

**Why are we doing this?**

- `mongoose.connect()` establishes a connection between our Node.js application and MongoDB.
- `process.env.MONGO_URI` retrieves the database connection string from our environment variables.
- `async/await` allows us to handle the asynchronous database connection.
- `try...catch` handles connection errors.
- `process.exit(1)` terminates the application if the database connection fails.

### 4.3 Create a Schema and Model

Mongoose allows us to define the structure of documents stored in a MongoDB collection.

Example:

```javascript
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number
    }
});

const User = mongoose.model('User', userSchema);

export default User;
```

**Understanding Schema and Model:**

- **Schema:** Defines the structure, data types, validation rules, and other properties of documents.
- **Model:** A constructor created from a schema that allows us to perform database operations such as creating, reading, updating, and deleting documents (CRUD).

## 5. Generate a .gitignore File

Before pushing our project to GitHub, we need to make sure that unnecessary files and sensitive information are not tracked by Git.

We can generate a `.gitignore` file using an online generator.

**Website:** [https://www.toptal.com/developers/gitignore](https://www.toptal.com/developers/gitignore)

### Steps:

1. Open the Gitignore Generator website.
2. Search and select the technologies used in your project, such as:
   - Node
   - VisualStudioCode
   - macOS
3. Generate the `.gitignore` file.
4. Copy the generated code.
5. Create a file named `.gitignore` in the root directory of your backend project.
6. Paste the copied code into it.

**Why are we doing this?**

- Prevents unnecessary files from being pushed to GitHub.
- Avoids uploading dependencies such as `node_modules/`.
- Helps protect sensitive information stored in `.env` files.
- Keeps the Git repository clean and lightweight.

**Important:** A `.gitignore` file only prevents untracked files from being added to Git. If a file is already tracked, adding it to `.gitignore` will not automatically remove it from Git tracking.

---

## 6. Creating Folders and Files Using Terminal

Instead of creating folders and files manually through VS Code, we can use terminal commands.

### 6.1 Create a Folder Using mkdir

```bash
mkdir folderName
```

**Example:**

```bash
mkdir src
```

This creates a directory named `src` in the current working directory.

To create multiple folders:

```bash
mkdir controllers models routes
```

To create nested directories:

```bash
mkdir -p src/controllers
```

**Why are we using mkdir?**

- `mkdir` stands for Make Directory.
- It creates new directories in our project.
- The `-p` flag creates parent directories if they don't already exist.

### 6.2 Create a File Using touch

```bash
touch filename.js
```

**Example:**

```bash
touch index.js
```

This creates an empty file named `index.js` in the current directory.

We can also create multiple files simultaneously:

```bash
touch index.js app.js
```

### 6.3 Create Multiple Folders and Files

For example, let's create a basic backend folder structure.

```bash
mkdir -p src/{controllers,models,routes,config}
touch src/index.js src/app.js
touch src/config/db.js
```

This creates the following structure:

```text
backend/
│
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── config/
│   │   └── db.js
│   ├── index.js
│   └── app.js
│
├── .env
├── .gitignore
└── package.json
```

**Useful Terminal Commands:**

| Command            | Purpose                       |
| ------------------ | ----------------------------- |
| `pwd`              | Shows the current directory   |
| `ls`               | Lists files and folders       |
| `cd folderName`    | Navigates into a folder       |
| `mkdir folderName` | Creates a folder              |
| `mkdir -p a/b`     | Creates nested folders        |
| `touch file.js`    | Creates an empty file         |
| `cd ..`            | Moves to the parent directory |

---

## 7. Install and Configure Nodemon

Install Nodemon as a development dependency.

```bash
npm install -D nodemon
```

Or, using pnpm:

```bash
pnpm add -D nodemon
```

**Why are we doing this?**

- Nodemon is a development utility that automatically restarts our Node.js application whenever it detects changes in the source files.
- Without Nodemon, we would have to manually stop and restart the server every time we modify our code.
- It improves development speed and makes testing changes easier.

### 7.1 Configure Nodemon in package.json

Open `package.json` and locate the `scripts` section.

Add the following script:

```json
{
    "scripts": {
        "dev": "nodemon src/index.js"
    }
}
```

**Why are we doing this?**

- `"dev"` is a custom script name.
- `nodemon` runs our application and monitors files for changes.
- `src/index.js` is the entry point of our backend application.

### 7.2 Start the Server Using Nodemon

Instead of running:

```bash
node src/index.js
```

We can now use:

```bash
npm run dev
```

Or:

```bash
pnpm dev
```

Whenever we save changes to our source files, Nodemon automatically restarts the server.

**Note:** Nodemon is installed as a development dependency because it is only needed during development, not in the production runtime.

---

## 8. Install and Configure Prettier

Install Prettier as a development dependency.

```bash
npm install -D prettier
```

Or, using pnpm:

```bash
pnpm add -D prettier
```

**Why are we doing this?**

- Prettier is an opinionated code formatter.
- It automatically formats our code according to a consistent style.
- It helps maintain clean, readable, and consistent code across the project.
- It reduces unnecessary formatting differences when working in a team.

For example, Prettier can automatically fix indentation, spacing, quotes, semicolons, and line breaks.

### 8.1 Create a .prettierrc File

Create a file named `.prettierrc` in the root directory of your project.

Add the following configuration:

```json
{
    "singleQuote": true,
    "semi": true,
    "tabWidth": 4,
    "trailingComma": "es5"
}
```

**Understanding the configuration:**

| Property        | Purpose                                     |
| --------------- | ------------------------------------------- |
| `singleQuote`   | Uses single quotes instead of double quotes |
| `semi`          | Adds semicolons at the end of statements    |
| `tabWidth`      | Sets indentation width to 4 spaces          |
| `trailingComma` | Adds trailing commas where supported by ES5 |

**Why are we doing this?**

The `.prettierrc` file contains the formatting rules that Prettier should follow throughout our project.

### 8.2 Create a .prettierignore File

Create another file named `.prettierignore` in the root directory.

Add:

```gitignore
node_modules/
dist/
coverage/
package-lock.json
pnpm-lock.yaml
```

**Why are we doing this?**

- `.prettierignore` tells Prettier which files and directories it should skip while formatting.
- We generally don't need to format generated files, installed dependencies, or lockfiles.
- It saves time and avoids unnecessary modifications.

### 8.3 Run Prettier

To format all supported files in the project:

```bash
npx prettier --write .
```

Or using pnpm:

```bash
pnpm exec prettier --write .
```

To check whether files follow the formatting rules without modifying them:

```bash
npx prettier --check .
```

---

## 9. Install and Configure Cookie-Parser

Install `cookie-parser` in your backend project.

```bash
npm install cookie-parser
```

Or, using pnpm:

```bash
pnpm add cookie-parser
```

**Why are we doing this?**

- Cookies are small pieces of data stored in the client's browser.
- When a browser sends a request to our backend, it can automatically include cookies in the HTTP request headers.
- Express does not automatically parse incoming cookies into a convenient JavaScript object.
- `cookie-parser` is Express middleware that parses the `Cookie` header and makes the cookies accessible through `req.cookies`.
- It can also parse signed cookies using a secret key.

It is commonly used for authentication, session management, and storing authentication-related tokens.

### 9.1 Import Cookie-Parser

Import `cookie-parser` into your Express application.

**Using CommonJS:**

```javascript
const cookieParser = require('cookie-parser');
```

**Using ES Modules:**

```javascript
import cookieParser from 'cookie-parser';
```

### 9.2 Configure Cookie-Parser as Middleware

Register it in your Express application using `app.use()`.

```javascript
app.use(cookieParser());
```

**Why are we doing this?**

- `app.use()` registers middleware in our Express application.
- `cookieParser()` returns middleware that processes incoming cookies.
- After registering it, we can access parsed cookies using `req.cookies`.

**Example:**

```javascript
app.get('/user', (req, res) => {
    console.log(req.cookies);

    res.send('Cookies received');
});
```

If the browser sends cookies with the request, we can access them as an object through `req.cookies`.

### 9.3 Read and Set Cookies

**Setting a cookie:**

```javascript
app.get('/set-cookie', (req, res) => {
    res.cookie('username', 'Madhav', {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000
    });

    res.send('Cookie set successfully');
});
```

**Reading a cookie:**

```javascript
app.get('/get-cookie', (req, res) => {
    const username = req.cookies.username;

    res.send(`Username: ${username}`);
});
```

**Understanding some cookie options:**

| Option | Purpose |
|---|---|
| `httpOnly` | Prevents JavaScript running in the browser from reading the cookie |
| `secure` | Sends the cookie only over HTTPS |
| `maxAge` | Defines how long the cookie remains valid |
| `sameSite` | Controls cross-site cookie sending behavior |

**Important:** `cookie-parser` parses incoming cookies. Express itself provides `res.cookie()` for setting cookies and `res.clearCookie()` for clearing them.

---

## 10. Install and Configure CORS

Install CORS in your backend project.

```bash
npm install cors
```

Or, using pnpm:

```bash
pnpm add cors
```

**Why are we doing this?**

- CORS stands for Cross-Origin Resource Sharing.
- Browsers enforce the Same-Origin Policy, which restricts frontend JavaScript from accessing resources from a different origin unless the server permits it.
- For example, our React frontend might run on `http://localhost:5173`, while our Express backend runs on `http://localhost:5000`.
- Since these have different origins, the browser may block frontend JavaScript from accessing the backend response unless the backend provides appropriate CORS headers.
- The `cors` package provides Express middleware that configures these headers.

### 10.1 Import CORS

Import the CORS package into your Express application.

**Using CommonJS:**

```javascript
const cors = require('cors');
```

**Using ES Modules:**

```javascript
import cors from 'cors';
```

### 10.2 Configure CORS Middleware

Register CORS in your Express application.

```javascript
app.use(cors());
```

**Why are we doing this?**

- `cors()` returns middleware that adds the necessary CORS response headers.
- It allows browsers to access responses from your backend when the CORS policy permits it.
- By default, this configuration allows requests from any origin.

### 10.3 Configure CORS for a Specific Frontend

In real-world applications, we generally want to allow requests only from our frontend application.

For example, if React is running on port `5173` and Express is running on port `5000`:

```javascript
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
```

**Understanding the configuration:**

| Property | Purpose |
|---|---|
| `origin` | Specifies which frontend origin is allowed to access the backend |
| `credentials` | Allows browsers to include credentials such as cookies in cross-origin requests |

**Important:** When using `credentials: true`, you must specify an exact allowed origin instead of using `origin: '*'`.

### 10.4 Configure Axios to Send Cookies

If your frontend and backend are running on different origins and you want to send cookies with Axios requests, configure Axios as follows:

```javascript
import axios from 'axios';

const response = await axios.get(
    'http://localhost:5000/api/users',
    {
        withCredentials: true
    }
);
```

**Why are we doing this?**

- `withCredentials: true` tells the browser to include credentials, such as cookies, in cross-origin requests.
- The backend must also allow credentials through its CORS configuration.
- Cookies must have appropriate attributes such as `SameSite` and `Secure` depending on the deployment environment.

**Note:** CORS is a browser security mechanism. It does not prevent tools like Postman or server-side applications from sending requests directly to your backend. It is not a replacement for authentication or authorization.

