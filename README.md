# 🚀 Backend Development Internship Task - 2  
### Kicktern – Service-Based IT Company Backend APIs

---

## 📌 Project Overview

This project implements backend APIs for a service-based IT company website.

It handles:

- Customer Contact Form Submissions
- Service Inquiry Requests
- Admin Management & Authentication
- Inquiry Status Management
- Protected Admin APIs

Built using industry-standard backend architecture and best practices.

---

## 🛠 Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose**
- **JWT Authentication**
- **bcrypt (Password Hashing)**

---

## 📂 Project Structure

```
kicktern-backend-task-2
│
├── server.js
├── .env
├── README.md
│
└── src
    ├── app.js
    ├── config
    │   └── db.js
    ├── controllers
    │   ├── auth.controller.js
    │   ├── contact.controller.js
    │   ├── service.controller.js
    │   └── admin.controller.js
    ├── models
    │   ├── Admin.js
    │   ├── Contact.js
    │   └── ServiceInquiry.js
    ├── routes
    │   ├── auth.routes.js
    │   ├── contact.routes.js
    │   ├── service.routes.js
    │   └── admin.routes.js
    ├── middlewares
    │   ├── auth.middleware.js
    │   └── error.middleware.js
    └── utils
        └── generateToken.js
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone https://github.com/simhadriuttareni/kicktern-backend-task-2.git
cd kicktern-backend-task-2
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Create `.env` File

Create a `.env` file in the root directory:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/kicktern_db
JWT_SECRET=supersecretkey
```

---

### 4️⃣ Start the Server

```bash
npx nodemon server.js
```

OR

```bash
node server.js
```

Server runs on:

```
http://localhost:5000
```

---

## 🔐 Admin Credentials

Default Admin Login:

```
Email: admin@kicktern.com
Password: admin123
```

---

## 📡 API Endpoints

---

### 🟢 Public APIs

#### ➤ Submit Contact Form

```
POST /api/contact
```

**Body (JSON):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "message": "Need website development services"
}
```

---

#### ➤ Submit Service Inquiry

```
POST /api/service
```

**Body (JSON):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "serviceType": "Web",
  "requirements": "Build an e-commerce platform"
}
```

---

### 🔑 Authentication

#### ➤ Admin Login

```
POST /api/auth/login
```

**Body (JSON):**
```json
{
  "email": "admin@kicktern.com",
  "password": "admin123"
}
```

Returns JWT token.

---

### 🔒 Protected Admin APIs  
(Requires Bearer Token in Authorization Header)

Header format:

```
Authorization: Bearer <your_token>
```

---

#### ➤ Get All Contacts (Paginated)

```
GET /api/admin/contacts?page=1
```

---

#### ➤ Get All Service Inquiries (Paginated)

```
GET /api/admin/services?page=1
```

---

#### ➤ Update Inquiry Status

```
PATCH /api/admin/services/:id
```

**Body:**
```json
{
  "status": "Resolved"
}
```

---

#### ➤ Delete Inquiry

```
DELETE /api/admin/services/:id
```

---

## 🗄 Database Schema

### Contact Schema

| Field   | Type   | Required |
|--------|--------|----------|
| name   | String | Yes      |
| email  | String | Yes      |
| phone  | String | No       |
| message| String | Yes      |
| timestamps | Auto | Yes |

---

### Service Inquiry Schema

| Field        | Type   | Required |
|-------------|--------|----------|
| name        | String | Yes      |
| email       | String | Yes      |
| serviceType | Enum   | Yes      |
| requirements| String | Yes      |
| status      | Enum (Pending / Resolved) |
| timestamps  | Auto |

---

## 🛡 Security Features

- JWT Authentication
- Password hashing using bcrypt
- Protected admin routes
- Input validation
- Centralized error handling
- Pagination for large datasets

---

## 🎯 Features Implemented

✔ Contact Form API  
✔ Service Inquiry API  
✔ Admin Authentication  
✔ Protected Admin Routes  
✔ Update Inquiry Status  
✔ Delete Inquiry  
✔ Pagination  
✔ Clean MVC Architecture  
✔ Professional Project Structure  

---

## 📬 Postman Collection

All APIs can be tested using Postman.  
Collection includes:

- Public APIs
- Auth API
- Protected Admin APIs

---

## 📌 Submission Notes

- Original work
- Structured backend architecture
- Industry-standard implementation
- Proper documentation included

---

## 👨‍💻 Developed By

**Simhadri Uttareni**  
Backend Development Internship Task – Kicktern  

GitHub:  
https://github.com/simhadriuttareni

---

# 🚀 Project Status: Completed & Ready for Evaluation
