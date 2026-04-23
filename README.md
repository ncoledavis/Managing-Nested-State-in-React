# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration



---

# User Profile Manager (React + Electron)

## Overview
This application is a simple React-based user profile manager that allows users to update nested profile data (specifically an address) in a clean and immutable way.  

It demonstrates:
- Managing **nested state** in React
- Updating state **immutably using the spread operator**
- Basic **form handling and validation**
- Converting a React app into a **desktop application using Electron**

Users can update their **street, city, and country**, and the app ensures that:
- Only fields that are entered are updated
- Existing values are preserved if inputs are left empty
- The update button is disabled unless at least one field is filled

---

## Features
- Editable user address (street, city, country)
- Immutable state updates (React best practice)
- Disabled button when no input is provided
- Styled UI with centered layout and animated button
- Packaged as a **desktop app using Electron**

---

## Project Structure

```
profile-app/
├── src/
│   ├── App.jsx
│   ├── UserProfile.jsx
│   ├── main.jsx
│   └── index.css
├── dist/              # Generated after build
├── main.cjs           # Electron main process
├── package.json
├── vite.config.js
```

---

## Installation & Setup

### 1. Clone the Repository

```
git clone <your-repo-url>
cd profile-app
```

### 2. Install Dependencies

```
npm install
```

### 3. Run in Development Mode (React only)

```
npm run dev
```

### 4. Build the App (Required for Electron)

```
npm run build
```

### 5. Run as a Desktop App (Electron)

```
npm run electron
```

---

## Important Configuration

### Vite Fix for Electron

Ensure your `vite.config.js` includes:

```js
base: './'
```

---

## Summary
This project was made to create a showcase on how to user react based pages to update nested values state immutably. Which was used so that way values were updated as needed 
YouTube Link: https://youtu.be/NFqJVDLPS7o
