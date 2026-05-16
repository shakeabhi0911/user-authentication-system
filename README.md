# User Authentication System

A secure authentication system built using:

- Node.js
- Express.js
- MongoDB
- bcrypt
- express-session

## Features

- User Registration
- Login System
- Password Hashing
- Session-Based Authentication
- Protected Dashboard
- Logout
- Form Validation
- Error Handling

---

## Step 1: Install Requirements

Install:

- Node.js
- MongoDB Community Server
- MongoDB Compass
- VS Code

---

## Step 2: Open Project

Open terminal inside project folder.

---

## Step 3: Install Dependencies

Run:

npm install

---

## Step 4: Start MongoDB

Open MongoDB Compass and connect to:

mongodb://127.0.0.1:27017

---

## Step 5: Run Project

Run:

npm run dev

---

## Step 6: Open Browser

Visit:

http://localhost:3000

---

## Security Features

### bcrypt Password Hashing

Passwords are hashed before storing in database.

### Session Authentication

Sessions store login state securely.

---

## Possible Vulnerabilities

- Brute Force Attacks
- Session Hijacking
- Weak Passwords

---

## Future Improvements

- JWT Authentication
- Forgot Password
- OTP Verification
- Google Login