# Laravel + React + Inertia.js Project Setup

This README explains the **complete setup** of Laravel with React + Inertia.js and the **CRUD implementation**.

In this project, CRUD is implemented in **two different ways**:

1. **Using Inertia.js (Controller → React Pages)**
2. **Using REST API (Controller → API → React via Axios/Fetch)**

---

## 🛠 Tech Stack

* **Backend:** Laravel
* **Frontend:** React.js
* **Routing Bridge:** Inertia.js
* **Database:** MySQL
* **API Calls:** Axios / Fetch
* **Build Tool:** Vite

---

## 📁 Project Structure

```
project-root/
│── app/
│   └── Http/
│       └── Controllers/
│           ├── ContactController.php
│           └── Api/ContactApiController.php
│
│── resources/
│   └── js/
│       ├── Pages/
│       │   └── Contact.jsx
│       ├── Components/
│       └── app.jsx
│
│── routes/
│   ├── web.php
│   └── api.php
│
│── database/
│   └── migrations/
│
│── README.md
```

---

## ⚙️ Laravel + React + Inertia Setup

### 1️⃣ Install Laravel

```
composer create-project laravel/laravel project-name
cd project-name
```

---

### 2️⃣ Install React + Inertia

```
composer require inertiajs/inertia-laravel
npm install @inertiajs/react react react-dom
npm install
```

---

### 3️⃣ Inertia Middleware Setup

```
php artisan inertia:middleware
```

Add middleware in `app/Http/Kernel.php`:

```
\App\Http\Middleware\HandleInertiaRequests::class,
```

---

### 4️⃣ Root View (app.blade.php)

```
<div id="app" data-page="{{ json_encode($page) }}"></div>
@vite('resources/js/app.jsx')
```

---

### 5️⃣ React Entry File (app.jsx)

* Initializes the Inertia app
* Dynamically loads React pages

---

## 🔁 CRUD Using Inertia.js (Controller → React Page)

### 📌 Flow

```
Browser → Web Route → Controller → Inertia::render() → React Page
```

---

### 🧠 Controller

* Data is passed directly to the React page
* No page reload

Operations:

* Create
* Read
* Update
* Delete

All operations are handled via **Laravel Controllers**.

---

### 📄 React Page (Pages/Contact.jsx)

* Receives data via props
* Uses `useForm()` from Inertia
* Form submits directly to Laravel routes

Features:

* Validation errors
* Flash messages
* SPA-like behavior

---

### ✅ Advantages (Inertia CRUD)

* No need to build APIs
* Faster development
* Direct use of Laravel validation
* No full page reload

---

## 🌐 CRUD Using REST API (Controller → API → React)

### 📌 Flow

```
React → Axios/Fetch → API Route → API Controller → JSON Response
```

---

### 🧠 API Controller

* Returns JSON responses
* Laravel handles validation
* Follows API response structure

API Endpoints:

* GET /api/contacts
* POST /api/contacts
* PUT /api/contacts/{id}
* DELETE /api/contacts/{id}

---

### 📄 React Component

* Uses Axios / Fetch for API calls
* Uses useState and useEffect
* Sends POST/PUT requests on form submit

Features:

* Fetch data
* Add record
* Edit record
* Delete record

---

### ✅ Advantages (API CRUD)

* Useful for mobile applications
* Frontend & backend are separated
* APIs are reusable

---

## 🔄 Inertia vs API Comparison

| Feature        | Inertia            | API        |
| -------------- | ------------------ | ---------- |
| Routing        | Laravel Web Routes | API Routes |
| Data Transfer  | Props              | JSON       |
| Validation     | Laravel            | Laravel    |
| Page Reload    | ❌ No               | ❌ No       |
| Mobile Support | ❌ No               | ✅ Yes      |

---

## 🚀 How to Run the Project

```
php artisan migrate
php artisan serve
npm run dev
```

---

## 📝 Conclusion

In this project:

* Laravel + React + Inertia setup is properly implemented
* Controller-based React pages are created using Inertia
* REST API based CRUD is also implemented
* Both approaches are production-ready and follow best practices

👉 If you want to use React with Laravel **without building heavy APIs**, then **Inertia.js is the best choice**.

---

✅ **Author:** XTeam Code Repo
