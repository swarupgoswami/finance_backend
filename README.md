# 💰 Finance Data Processing Backend API

---

## 🚀 Overview

This project is a **secure backend system for managing financial transactions** (income & expenses).

It implements:

* 🔐 JWT Authentication
* 🧠 Role-Based Access Control (RBAC)
* 🔒 Resource-Level Authorization (ownership checks)
* 💰 Transaction management (CRUD)
* 📊 Financial analytics (summary & category breakdown)

---

## 🌐 Live API

👉 https://finance-backend-3zu7.onrender.com

⚠️ Note: Free tier may take ~20–30 seconds to wake up on first request.

---

## 🛠 Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT (Authentication)
* bcrypt.js (Password hashing)

---

## 📁 Project Structure

```
src/
 ├── config/
 │     └── db.js
 ├── controllers/
 │     ├── authController.js
 │     └── transactionController.js
 ├── middleware/
 │     └── authMiddleware.js
 ├── models/
 │     ├── User.js
 │     └── Transaction.js
 ├── routes/
 │     ├── authRoutes.js
 │     ├── transactionRoutes.js
 │     └── testRoutes.js
server.js
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone repository

```bash
git clone <your-repo-link>
cd finance-backend
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Create `.env`

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
```

---

### 4️⃣ Run server

```bash
npm run dev
```

---

## 🔐 Authentication Flow

```
Register → Login → Receive Token → Access Protected APIs
```

---

# 📡 API DOCUMENTATION

---

## 🔐 AUTH ROUTES

---

### 🟢 Register

**POST /api/auth/register**

#### Request Body

```json
{
  "name": "Swarup",
  "email": "swarup@gmail.com",
  "password": "123456",
  "role": "admin"
}
```

#### Response

```json
{
  "_id": "user_id",
  "email": "swarup@gmail.com",
  "role": "admin"
}
```

---

### 🟢 Login

**POST /api/auth/login**

#### Request Body

```json
{
  "email": "swarup@gmail.com",
  "password": "123456"
}
```

#### Response

```json
{
  "token": "JWT_TOKEN",
  "user": {
    "id": "user_id",
    "role": "admin"
  }
}
```

---

## 🔐 Authorization Header

```
Authorization: Bearer <JWT_TOKEN>
```

---

## 🧠 Role-Based Access

| Role    | Permissions          |
| ------- | -------------------- |
| Admin   | Full access          |
| Analyst | Create, Read, Update |
| Viewer  | Read only            |

---

# 💰 TRANSACTION ROUTES

---

### 🟢 Create Transaction

**POST /api/transactions**

#### Access

Admin, Analyst

#### Body

```json
{
  "amount": 500,
  "type": "expense",
  "category": "food",
  "date": "2026-04-01"
}
```

---

### 🟢 Get Transactions

**GET /api/transactions**

#### Query Params (optional)

```
?type=expense&category=food&startDate=2026-04-01&endDate=2026-04-10
```

---

### 🟢 Update Transaction

**PUT /api/transactions/:id**

#### Body

```json
{
  "amount": 1200,
  "category": "shopping"
}
```

---

### 🟢 Delete Transaction

**DELETE /api/transactions/:id**

✔ Includes ownership check for security

---

# 📊 ANALYTICS ROUTES

---

### 📈 Summary

**GET /api/transactions/summary**

#### Response

```json
{
  "totalIncome": 10000,
  "totalExpense": 4000,
  "savings": 6000
}
```

---

### 📊 Category Breakdown

**GET /api/transactions/category**

#### Response

```json
[
  { "_id": "food", "total": 2000 },
  { "_id": "rent", "total": 1500 }
]
```

---

# 🔒 SECURITY IMPLEMENTATION

* JWT Authentication
* Password hashing (bcrypt)
* Role-based authorization
* Resource-level authorization (ownership check)
* Protected routes middleware

---

# 🔄 DATA FLOW

### 🔹 Auth Flow

```
User → Register/Login → JWT Token → Access APIs
```

### 🔹 Transaction Flow

```
User → Create Transaction → Store in DB → Fetch with filters → Aggregate for analytics
```

### 🔹 Authorization Flow

```
Request → Token Verify → Role Check → Ownership Check → Response
```

---

# 🧪 Postman Collection

👉 Exported Postman collection included in repo

### How to use:

1. Open Postman
2. Click **Import**
3. Select the JSON file
4. Use APIs directly

---

# 📌 Key Highlights

* Clean architecture
* Scalable backend design
* Secure API implementation
* Real-world backend features

---

# 🚀 Future Improvements

* Pagination
* Sorting
* Caching
* Deployment scaling

---

# 👨‍💻 Author

**Swarup Goswami**

---
