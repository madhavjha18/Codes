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

---

## 11. Install and Configure mongoose-aggregate-paginate-v2

Install `mongoose-aggregate-paginate-v2` in your backend project.

```bash
npm install mongoose-aggregate-paginate-v2
```

Or, using pnpm:

```bash
pnpm add mongoose-aggregate-paginate-v2
```

**Why are we doing this?**

- `mongoose-aggregate-paginate-v2` is a pagination plugin for Mongoose aggregation queries.
- It allows us to divide large query results into smaller pages instead of returning all documents at once.
- It works with MongoDB's Aggregation Pipeline.
- It provides useful pagination information, such as the total number of documents, total pages, current page, and next/previous page availability.
- It is particularly useful when building APIs that return large amounts of data.

### 11.1 What is Pagination and Why Do We Need It?

Suppose our MongoDB collection contains 10,000 users.

If we fetch all 10,000 users in a single API request, it can:
- Increase server processing time.
- Consume more memory.
- Increase network payload size.
- Slow down the frontend.

Instead, we can divide the results into smaller pages.

For example, if we display 10 users per page:

| Page | Users |
|---|---|
| Page 1 | Users 1–10 |
| Page 2 | Users 11–20 |
| Page 3 | Users 21–30 |
| Page 4 | Users 31–40 |

This way, the frontend only requests the data it currently needs.

### 11.2 What is MongoDB Aggregation?

Before understanding the plugin, we should understand aggregation.

- Aggregation is a MongoDB feature used to process and transform documents.
- It allows us to perform operations such as filtering, grouping, sorting, joining collections, and calculating values.
- Aggregation uses a sequence of stages called an Aggregation Pipeline.
- Each stage processes documents and passes its output to the next stage.

**Example:**

```javascript
const users = await User.aggregate([
    {
        $match: {
            age: { $gte: 18 }
        }
    },
    {
        $sort: {
            createdAt: -1
        }
    }
]);
```

Here:
- `$match` filters users whose age is greater than or equal to 18.
- `$sort` sorts the results by creation date in descending order.

### 11.3 Configure the Plugin in Mongoose Schema

First, import the plugin into your model file.

**Using ES Modules:**

```javascript
import mongoose from 'mongoose';
import mongooseAggregatePaginate from 'mongoose-aggregate-paginate-v2';
```

Now, create a schema and attach the plugin to it.

```javascript
const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true,
            unique: true
        }
    },
    {
        timestamps: true
    }
);

// Attach aggregation pagination plugin
userSchema.plugin(mongooseAggregatePaginate);

// Create model
const User = mongoose.model('User', userSchema);

export default User;
```

**Why are we doing this?**

- `userSchema.plugin()` registers the pagination functionality with our Mongoose schema.
- It adds the `aggregatePaginate()` method to the model.
- We can now use this method to paginate aggregation query results.

### 11.4 Use aggregatePaginate() to Fetch Paginated Results

After configuring the plugin, we can use it in our controller.

```javascript
const getUsers = async (req, res) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const aggregate = User.aggregate([
            {
                $sort: {
                    createdAt: -1
                }
            }
        ]);

        const users = await User.aggregatePaginate(
            aggregate,
            {
                page,
                limit
            }
        );

        res.status(200).json({
            success: true,
            data: users
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
```

**Understanding the code:**

- `req.query.page` retrieves the requested page number from the URL.
- `req.query.limit` retrieves the number of documents to display per page.
- `User.aggregate()` creates an aggregation pipeline.
- `User.aggregatePaginate()` executes the aggregation with pagination.
- The plugin returns the paginated documents along with pagination metadata.

### 11.5 Understanding the Pagination Options

```javascript
{
    page: 1,
    limit: 10
}
```

| Option | Purpose |
|---|---|
| `page` | Specifies which page to retrieve |
| `limit` | Specifies how many documents to retrieve per page |

For example:

```text
GET /api/users?page=1&limit=10
GET /api/users?page=2&limit=10
GET /api/users?page=3&limit=10
```

Each request retrieves a different page of users.

### 11.6 Understanding the Response

The plugin returns an object containing pagination information.

Some important properties include:

| Property | Purpose |
|---|---|
| `docs` | Documents returned for the current page |
| `totalDocs` | Total number of matching documents |
| `limit` | Number of documents per page |
| `page` | Current page number |
| `totalPages` | Total number of available pages |
| `hasNextPage` | Whether another page exists |
| `hasPrevPage` | Whether a previous page exists |
| `nextPage` | Next page number, if available |
| `prevPage` | Previous page number, if available |

**Example response structure:**

```json
{
    "docs": [
        {
            "username": "user1",
            "email": "user1@example.com"
        }
    ],
    "totalDocs": 100,
    "limit": 10,
    "page": 1,
    "totalPages": 10,
    "hasNextPage": true,
    "hasPrevPage": false,
    "nextPage": 2,
    "prevPage": null
}
```

**Note:** The example shows a simplified response. The actual response also contains other pagination properties.

---

## 12. Install and Configure bcrypt and jsonwebtoken

These two libraries are commonly used to implement authentication and authorization in backend applications.

### 12.1 Install bcrypt

Install bcrypt in your backend project.

```bash
npm install bcrypt
```

Or, using pnpm:

```bash
pnpm add bcrypt
```

**Why are we doing this?**

- We should never store users' passwords directly in the database as plain text.
- bcrypt is a password-hashing library used to securely hash passwords.
- It uses a salt and a computationally expensive hashing algorithm to make password cracking more difficult.
- During login, we compare the entered password with the previously stored hash instead of decrypting the password.

**Important:** Hashing is a one-way process, unlike encryption. We cannot retrieve the original password from its hash.

### 12.2 How to Use bcrypt

**Import bcrypt using ES Modules:**

```javascript
import bcrypt from 'bcrypt';
```

**A. Hashing a Password**

```javascript
const password = 'mypassword123';

// Generate password hash
const hashedPassword = await bcrypt.hash(password, 10);

console.log(hashedPassword);
```

**Understanding the code:**

- `bcrypt.hash()` hashes the password.
- The first argument is the original password.
- The second argument (`10`) is the salt rounds (cost factor).
- A salt is generated automatically by bcrypt and included in the resulting hash.
- Higher salt rounds increase the computational cost of hashing.

We should store `hashedPassword` in MongoDB instead of the original password.

**B. Comparing a Password During Login**

```javascript
const isPasswordCorrect = await bcrypt.compare(
    enteredPassword,
    user.password
);

if (isPasswordCorrect) {
    console.log('Password matched');
} else {
    console.log('Invalid password');
}
```

**Understanding the code:**

- `bcrypt.compare()` compares the entered password with the stored password hash.
- It returns `true` if the password matches.
- It returns `false` if the password does not match.
- We do not need to manually extract or generate the salt because bcrypt handles that internally.

---

### 12.3 Install jsonwebtoken

Install the jsonwebtoken library.

```bash
npm install jsonwebtoken
```

Or, using pnpm:

```bash
pnpm add jsonwebtoken
```

**Why are we doing this?**

- JWT stands for JSON Web Token.
- It is a compact token format used to securely transmit claims between two parties.
- In backend applications, JWTs are commonly used to authenticate users after successful login.
- The server generates a token after verifying the user's credentials.
- The client sends this token with subsequent requests to prove its authenticated identity.
- The backend verifies the token before allowing access to protected routes.

**Note:** JWT is a token format, whereas `jsonwebtoken` is a Node.js library used to create and verify JWTs.

### 12.4 Import jsonwebtoken

**Using ES Modules:**

```javascript
import jwt from 'jsonwebtoken';
```

**Using CommonJS:**

```javascript
const jwt = require('jsonwebtoken');
```

### 12.5 Create a JWT Secret

First, add a secret key to your `.env` file.

```env
JWT_SECRET=your_super_secret_key
```

**Why are we doing this?**

- The secret key is used to sign and verify JWTs when using the HS256 algorithm.
- It helps ensure that the token has not been modified.
- We should never hardcode this secret in our application.
- Keep it private and never upload it to GitHub.

### 12.6 Generate a JWT Token

After successfully verifying the user's password, generate a JWT.

```javascript
const token = jwt.sign(
    {
        _id: user._id,
        email: user.email
    },
    process.env.JWT_SECRET,
    {
        expiresIn: '1d'
    }
);
```

**Understanding the code:**

`jwt.sign()` accepts three important arguments:

1. **Payload:** Data we want to include inside the token, such as the user's ID.
2. **Secret Key:** Used to sign the token.
3. **Options:** Additional configurations such as token expiration time.

Here, `expiresIn: '1d'` means the token expires after one day.

**Important:** JWT payloads are encoded, not encrypted. Do not store passwords, secret keys, or other sensitive information inside the payload.

### 12.7 Verify a JWT Token

Whenever a user accesses a protected route, we need to verify their JWT.

```javascript
const decodedToken = jwt.verify(
    token,
    process.env.JWT_SECRET
);

console.log(decodedToken);
```

**Understanding the code:**

- `jwt.verify()` checks whether the token has a valid signature.
- It also checks whether the token has expired.
- If verification succeeds, it returns the decoded payload.
- If the token is invalid or expired, it throws an error.

We generally perform this operation inside authentication middleware before allowing access to protected routes.

---

### 12.8 Understanding the Authentication Flow

Let's understand how bcrypt and JWT work together during user registration and login.

**User Registration:**

1. User submits their username, email, and password.
2. Backend receives the request.
3. bcrypt hashes the password.
4. Backend stores the user details and hashed password in MongoDB.

**User Login:**

1. User submits their email and password.
2. Backend finds the user in MongoDB.
3. bcrypt compares the entered password with the stored hash.
4. If the password matches, the backend generates a JWT using `jwt.sign()`.
5. The token is sent to the client, commonly through an HTTP-only cookie.

**Accessing Protected Routes:**

1. Client sends a request containing the authentication cookie.
2. Backend extracts the JWT from the cookie.
3. `jwt.verify()` verifies the token.
4. If verification succeeds, the user is allowed to access the protected route.

### 12.9 Important Differences

| bcrypt | jsonwebtoken |
|---|---|
| Password hashing library | JWT creation and verification library |
| Protects user passwords | Handles token-based authentication |
| Uses `hash()` | Uses `sign()` |
| Uses `compare()` | Uses `verify()` |
| Used during registration and login | Used during login and subsequent authenticated requests |

**Security Notes:**

- Never store plain-text passwords in MongoDB.
- Never expose your JWT secret.
- Always verify JWTs before granting access to protected routes.
- Use HTTPS in production.
- Set appropriate cookie options such as `httpOnly`, `secure`, and `sameSite` when storing JWTs in cookies.
- Use strong, randomly generated JWT secrets and an explicit signing algorithm.
- Handle expired and invalid tokens appropriately.

---

## 13. Install and Configure Multer and Cloudinary

Multer and Cloudinary are commonly used together when implementing file uploads in backend applications.

### 13.1 Install Multer

Install Multer in your backend project.

```bash
npm install multer
```

Or, using pnpm:

```bash
pnpm add multer
```

**What is Multer?**

- Multer is an Express middleware used to handle file uploads.
- It processes incoming requests with the `multipart/form-data` content type.
- It extracts uploaded files and makes them available through `req.file` or `req.files`.
- It can store uploaded files either in memory or on the local disk.

**Why are we using it?**

When a user uploads an image or video from the frontend, the file is sent to the backend as multipart form data.

Express does not parse uploaded files by itself. Multer handles this process and makes the uploaded file accessible to our application.

### 13.2 Configure Multer

Create a folder named `middlewares` inside your `src` directory.

Create a file named `multer.middleware.js`.

**Import Multer using ES Modules:**

```javascript
import multer from 'multer';
```

Now configure Multer:

```javascript
const storage = multer.memoryStorage();

export const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});
```

**Understanding the code:**

- `multer.memoryStorage()` stores uploaded files temporarily in the server's memory as Buffer objects.
- `fileSize` limits the maximum uploaded file size to 5 MB.
- `upload` is the configured Multer middleware that we can use in our routes.

**Why are we using memoryStorage?**

Since we are going to upload files directly to Cloudinary, we don't necessarily need to save them permanently on our local server.

Multer temporarily stores the file in memory, and we can send its buffer directly to Cloudinary.

The uploaded file can be accessed using:

```javascript
req.file.buffer
```

**Note:** Memory storage is suitable for controlled uploads, but large files or too many simultaneous uploads can consume significant memory. Always configure appropriate file-size and file-count limits.

### 13.3 Install Cloudinary

Install the Cloudinary Node.js SDK.

```bash
npm install cloudinary
```

Or, using pnpm:

```bash
pnpm add cloudinary
```

**What is Cloudinary?**

Cloudinary is a cloud-based media management platform that allows us to upload, store, manage, transform, optimize, and deliver images and videos.

**Why are we using it?**

- We don't need to permanently store uploaded images and videos on our backend server.
- It provides cloud storage for media files.
- It generates URLs through which uploaded files can be accessed.
- It provides image optimization and transformation features.
- It helps deliver media efficiently through its content delivery infrastructure.

For example, when a user uploads a profile picture, Cloudinary stores the image and returns a URL that we can save in MongoDB.

### 13.4 Create a Cloudinary Account

1. Visit [Cloudinary](https://cloudinary.com/).
2. Create a free account.
3. Open your Cloudinary Dashboard.
4. Find your account credentials:
   - Cloud Name
   - API Key
   - API Secret

Add these credentials to your backend `.env` file.

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**Why are we doing this?**

These credentials allow our backend application to authenticate with Cloudinary and upload files to our account.

**Important:** Never expose your Cloudinary API Secret in frontend code or upload it to GitHub.

### 13.5 Configure Cloudinary

Create a file named `cloudinary.js` inside your `src/config` directory.

Import Cloudinary using ES Modules:

```javascript
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

export default cloudinary;
```

**Why are we doing this?**

- `cloudinary.config()` configures our Cloudinary account credentials.
- It establishes the configuration required to communicate with Cloudinary.
- We export the configured Cloudinary instance so that other files can use it for uploading and managing media.

### 13.6 Upload Files to Cloudinary

Now that Multer and Cloudinary are configured, we can upload files directly from our backend to Cloudinary.

Create a utility file named `cloudinary.js` inside your `src/utils` directory if you prefer keeping upload logic separate from configuration.

For this example, assume the Cloudinary configuration is exported from `src/config/cloudinary.js`.

**Example upload utility:**

```javascript
import cloudinary from '../config/cloudinary.js';

const uploadOnCloudinary = async (buffer) => {
    try {
        if (!buffer) return null;

        const result = await new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                {
                    resource_type: 'auto',
                    folder: 'my-app'
                },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            );

            uploadStream.end(buffer);
        });

        return result;

    } catch (error) {
        console.error('Cloudinary upload failed:', error);
        return null;
    }
};

export default uploadOnCloudinary;
```

**Understanding the code:**

- `cloudinary.uploader.upload_stream()` creates a stream for uploading files to Cloudinary.
- `buffer` contains the uploaded file data received through Multer's memory storage.
- `resource_type: 'auto'` allows Cloudinary to automatically detect the resource type.
- `folder` specifies the Cloudinary folder where the file should be stored.
- `uploadStream.end(buffer)` sends the file buffer to Cloudinary.
- The Promise allows us to handle the asynchronous upload operation using `await`.
- On successful upload, Cloudinary returns information about the uploaded file.

Some important properties returned by Cloudinary:

| Property | Purpose |
|---|---|
| `secure_url` | HTTPS URL of the uploaded file |
| `public_id` | Unique identifier of the uploaded file |
| `resource_type` | Type of uploaded resource |
| `format` | File format |

### 13.7 Use Multer and Cloudinary in an Express Route

Now we can combine both libraries.

```javascript
import express from 'express';
import { upload } from '../middlewares/multer.middleware.js';
import uploadOnCloudinary from '../utils/cloudinaryUpload.js';

const router = express.Router();

router.post('/upload', upload.single('image'), async (req, res) => {
    try {
        const result = await uploadOnCloudinary(req.file?.buffer);

        if (!result) {
            return res.status(500).json({
                success: false,
                message: 'File upload failed'
            });
        }

        res.status(200).json({
            success: true,
            message: 'File uploaded successfully',
            imageUrl: result.secure_url,
            publicId: result.public_id
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;
```

**Understanding the workflow:**

1. The frontend sends an image using `multipart/form-data`.
2. `upload.single('image')` receives the uploaded image through Multer.
3. Multer stores the image temporarily in memory.
4. `req.file.buffer` provides the image data.
5. `uploadOnCloudinary()` sends the image to Cloudinary.
6. Cloudinary uploads the image and returns its URL and public ID.
7. We can store the URL and public ID in MongoDB.

**Important:** In production, validate the file type and size, handle Multer errors, and clean up any uploaded Cloudinary assets if a later database operation fails.

### 13.8 Store Cloudinary URL in MongoDB

We generally don't store the actual image or video inside MongoDB.

Instead, we store its Cloudinary URL and public ID.

For example:

```javascript
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    avatar: {
        type: String
    },
    avatarPublicId: {
        type: String
    }
});
```

After successfully uploading the image:

```javascript
const user = await User.create({
    username: 'Madhav',
    avatar: result.secure_url,
    avatarPublicId: result.public_id
});
```

**Why are we doing this?**

- Cloudinary manages the actual media files.
- MongoDB stores the references to those files.
- We can retrieve and display the images using their URLs.
- The public ID allows us to manage or delete the uploaded asset later.

---

### 13.9 Alternative to Multer: express-fileupload

Another Express middleware for handling file uploads is `express-fileupload`.

It can be used as an alternative to Multer.

**Install express-fileupload:**

```bash
npm install express-fileupload
```

Or, using pnpm:

```bash
pnpm add express-fileupload
```

**What is express-fileupload?**

- It is Express middleware used to handle file uploads.
- It processes `multipart/form-data` requests.
- It makes uploaded files accessible through `req.files`.
- It provides a straightforward API for handling uploaded files.

**Why might we use it?**

It provides a simpler approach to handling file uploads without explicitly configuring Multer's storage engines and upload methods.

### 13.10 Configure express-fileupload

Import the package:

```javascript
import fileUpload from 'express-fileupload';
```

Register it as middleware:

```javascript
app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: '/tmp/'
}));
```

**Understanding the configuration:**

- `useTempFiles: true` tells the middleware to store uploaded files in temporary files rather than keeping the entire file in memory.
- `tempFileDir` specifies the directory used for temporary file storage.

### 13.11 Upload a File Using express-fileupload

Suppose the frontend sends a file with the field name `image`.

```javascript
app.post('/upload', async (req, res) => {
    try {
        const file = req.files?.image;

        if (!file) {
            return res.status(400).json({
                message: 'No file uploaded'
            });
        }

        const result = await cloudinary.uploader.upload(
            file.tempFilePath,
            {
                folder: 'my-app'
            }
        );

        res.status(200).json({
            success: true,
            imageUrl: result.secure_url
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});
```

**Understanding the code:**

- `req.files.image` accesses the uploaded file.
- `file.tempFilePath` provides the path of the temporary file.
- `cloudinary.uploader.upload()` uploads the file to Cloudinary.
- `result.secure_url` contains the URL of the uploaded image.

**Important:** If you enable temporary files, configure cleanup of temporary files after upload, including failure cases.

### 13.12 Difference Between Multer and express-fileupload

| Feature | Multer | express-fileupload |
|---|---|---|
| Purpose | File upload middleware | File upload middleware |
| Access uploaded file | `req.file` / `req.files` | `req.files` |
| Storage | Memory or disk storage | Memory or temporary files |
| Configuration | More configurable | Simpler setup |
| File filtering | Built-in `fileFilter` | Different validation approach |
| Common usage | Structured file upload workflows | Simple file upload workflows |

**Note:** Use either Multer or express-fileupload for a particular upload route. Do not register both to process the same incoming file request.

