# 🚀 Supabase Realtime Todos App

A modern full-stack learning project built with React + Supabase featuring:

- 🔐 Authentication
- 📝 CRUD Operations
- ⚡ Realtime Subscriptions
- 🖼️ File Uploads
- ☁️ Supabase Storage
- 🔄 Live Sync Between Tabs
- 🛡️ Row Level Security (RLS)

This project was created to deeply understand how Supabase works internally with PostgreSQL, authentication, realtime subscriptions, and storage.

---

````md

# 📸 Project Overview

This application allows authenticated users to:

- Create todos
- Upload images
- Update existing todos
- Delete todos
- Sync todos in realtime
- Store user-specific records securely

The application demonstrates how frontend applications communicate directly with Supabase services without manually building a backend server.

---

# 🧠 What I Learned

This project helped understand:

- Supabase architecture
- PostgreSQL CRUD flow
- Authentication lifecycle
- Session handling
- Realtime database subscriptions
- Storage buckets
- RLS policies
- React state management
- Async operations

---

# ⚙️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend UI |
| Vite | Development environment |
| Supabase | Backend as a Service |
| PostgreSQL | Database |
| Supabase Auth | Authentication |
| Supabase Storage | File uploads |
| Supabase Realtime | Live subscriptions |
| CSS | Styling |

---

# 🏗️ Application Architecture

```txt
React Frontend
      ↓
Supabase Client SDK
      ↓
Supabase Services
 ├── PostgreSQL
 ├── Authentication
 ├── Storage
 └── Realtime Engine
````

---

# 🔐 Authentication Flow

```txt
User Signup/Login
        ↓
Supabase Auth
        ↓
Session Generated
        ↓
JWT Token Created
        ↓
User Access Granted
```

The application supports:

* User signup
* User login
* Session persistence
* Logout
* Auth state listener

---

# 🗃️ Database Flow

```txt
React Form
    ↓
Supabase Query
    ↓
PostgreSQL Table
    ↓
Realtime Subscription
    ↓
UI Updated Instantly
```

---

# 📂 Features

## ✅ Authentication

* Signup using email/password
* Login using email/password
* Logout functionality
* Persistent sessions

---

## ✅ CRUD Operations

### Create Todo

Users can:

* Add title
* Add description
* Select date/time
* Upload image

---

### Read Todos

Todos are fetched using:

```js
select("*")
```

and ordered by creation time.

---

### Update Todos

Users can edit existing todo data using modal dialog updates.

---

### Delete Todos

Todos can be removed securely from database.

---

## ⚡ Realtime Subscriptions

The app listens to PostgreSQL changes using Supabase realtime subscriptions.

```txt
INSERT
UPDATE
DELETE
```

changes instantly update all connected clients.

---

## 🖼️ Storage Uploads

Images are uploaded into:

```txt
images-bucket
```

using Supabase Storage.

Uploaded files generate public URLs automatically.

---

# 🧩 Important Methods Used

## Authentication Methods

```js
supabase.auth.signUp()
supabase.auth.signInWithPassword()
supabase.auth.signOut()
supabase.auth.getSession()
supabase.auth.onAuthStateChange()
```

---

## Database Methods

```js
.from()
.select()
.insert()
.update()
.delete()
.eq()
.order()
.single()
```

---

## Realtime Methods

```js
.channel()
.on()
.subscribe()
.removeChannel()
```

---

## Storage Methods

```js
.storage.from().upload()
.storage.from().getPublicUrl()
```

---

# 🔄 Realtime Subscription Flow

```txt
Database Change
       ↓
PostgreSQL WAL Logs
       ↓
Supabase Realtime Server
       ↓
WebSocket Event
       ↓
React State Updated
```

---

# 🔐 Row Level Security (RLS)

The project uses email-based ownership policies.

Example concept:

```sql
auth.jwt()->>'email' = email
```

This ensures users can only access their own records.

---

# 📁 Suggested Folder Structure

```txt
src/
│
├── controller/
│   └── supabase-client.js
│
├── App.jsx
├── App.css
└── main.jsx
```

---

# 🚀 Getting Started

## 1. Clone Repository

```bash
git clone YOUR_REPOSITORY_URL
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Run Development Server

```bash
npm run dev
```

---

# 🔑 Environment Variables

Create:

```txt
.env
```

Add:

```env
VITE_SUPABASE_URL=YOUR_PROJECT_URL
VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY
```

---

# 🛠️ Supabase Setup

## Create:

* Supabase project
* todos table
* storage bucket
* authentication provider
* realtime publication
* RLS policies

---

# 📚 Supabase Documentation

## Official Documentation

[Supabase Docs](https://supabase.com/docs?utm_source=chatgpt.com)

---

## Authentication Docs

[Supabase Authentication Docs](https://supabase.com/docs/guides/auth?utm_source=chatgpt.com)

---

## Database Docs

[Supabase Database Docs](https://supabase.com/docs/guides/database?utm_source=chatgpt.com)

---

## Realtime Docs

[Supabase Realtime Docs](https://supabase.com/docs/guides/realtime?utm_source=chatgpt.com)

---

## Storage Docs

[Supabase Storage Docs](https://supabase.com/docs/guides/storage?utm_source=chatgpt.com)

---

# 🎯 Learning Goals

This project was built to understand:

* Backend architecture
* Full-stack development
* Database relationships
* Secure authentication
* Realtime systems
* File storage systems
* Modern frontend/backend communication

---

# 📈 Future Improvements

* Better UI/UX
* Optimistic updates
* User profile system
* Protected routes
* Drag and drop todos
* Todo categories
* Search and filtering
* Pagination
* Dark mode
* Realtime collaborative editing

---

# ⚠️ Disclaimer

This project is created for:

```txt
Learning & Educational Purposes
```

It is not production optimized.

---

# 📜 License

MIT License

Free to use for learning and educational purposes.

---

# 👨‍💻 Author

## StackWise Dev

Built with React + Supabase to deeply learn modern full-stack architecture.

---

```
```
