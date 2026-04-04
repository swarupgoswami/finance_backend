# 💰 Finance Data Processing Backend API

---

## 🚀 Overview

This is a **backend system for managing financial data** including income and expenses.

It supports:

* 🔐 Authentication (JWT)
* 🧠 Role-Based Access Control (RBAC)
* 💰 Transaction management (CRUD)
* 📊 Financial analytics (summary & category breakdown)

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
 │     └── Transactions.js
 ├── routes/
 │     ├── authRoutes.js
 │     ├── transactionRoutes.js
 │     └── testRoutes.js
server.js
.env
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

### 🔹 Register → Login → Get Token → Use Token in Protected Routes

---

# 📡 API DOCUMENTATION

---

# 🔐 AUTH ROUTES

---

## 🟢 Register User

### Endpoint

```
POST /api/auth/register
```

### Request Body

```json
{
  "name": "Swarup",
  "email": "swarup@gmail.com",
  "password": "123456",
  "role": "admin"
}
```

### Response

```json
{
  "_id": "user_id",
  "name": "Swarup",
  "email": "swarup@gmail.com",
  "role": "admin"
}
```

---

## 🟢 Login User

### Endpoint

```
POST /api/auth/login
```

### Request Body

```json
{
  "email": "swarup@gmail.com",
  "password": "123456"
}
```

### Response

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

All protected routes require:

```
Authorization: Bearer <JWT_TOKEN>
```

---

# 🧠 ROLE-BASED ACCESS CONTROL

| Role    | Access                 |
| ------- | ---------------------- |
| Admin   | Full access            |
| Analyst | Create + Read + Update |
| Viewer  | Read only              |

---

# 💰 TRANSACTION ROUTES

---

## 🟢 Create Transaction

### Endpoint

```
POST /api/transactions
```

### Access

Admin, Analyst

### Request Body

```json
{
  "amount": 500,
  "type": "expense",
  "category": "food",
  "date": "2026-04-01"
}
```

### Response

```json
{
  "_id": "transaction_id",
  "amount": 500,
  "type": "expense",
  "category": "food",
  "user": "user_id"
}
```

---

## 🟢 Get Transactions

### Endpoint

```
GET /api/transactions
```

### Access

All roles

### Query Params (optional)

```
?type=expense&category=food&startDate=2026-04-01&endDate=2026-04-10
```

### Response

```json
[
  {
    "_id": "transaction_id",
    "amount": 500,
    "type": "expense",
    "category": "food"
  }
]
```

---

## 🟢 Update Transaction

### Endpoint

```
PUT /api/transactions/:id
```

### Access

Admin, Analyst

### Request Body

```json
{
  "amount": 1200,
  "category": "shopping"
}
```

### Response

```json
{
  "_id": "transaction_id",
  "amount": 1200,
  "category": "shopping"
}
```

---

## 🟢 Delete Transaction

### Endpoint

```
DELETE /api/transactions/:id
```

### Access

Admin

### Security

✔ Ownership check implemented

### Response

```json
{
  "message": "Transaction deleted"
}
```

---

# 📊 ANALYTICS ROUTES

---

## 📈 Summary

### Endpoint

```
GET /api/transactions/summary
```

### Response

```json
{
  "totalIncome": 10000,
  "totalExpense": 4000,
  "savings": 6000
}
```

---

## 📊 Category Breakdown

### Endpoint

```
GET /api/transactions/category
```

### Response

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
* Resource-level authorization (ownership checks)
* Protected routes middleware

---

# 🔄 DATA FLOW (IMPORTANT)

### 🔹 Auth Flow

```
Register → Login → Token → Access APIs
```

---

### 🔹 Transaction Flow

```
User → Create Transaction → Stored in DB → Retrieved via Filters → Aggregated for Summary
```

---

### 🔹 Authorization Flow

```
Request → JWT Verified → Role Checked → Ownership Checked → Access Granted/Denied
```

---

# 🧪 Testing

Use:

* Postman
* Thunder Client

Include header:

```
Authorization: Bearer <token>
```

---

# 📌 Key Highlights

* Clean architecture
* Scalable design
* Secure APIs
* Real-world backend implementation

---

# 🚀 Future Improvements

* Pagination
* Caching
* File uploads (CSV)
* Deployment

---

# 👨‍💻 Author

**Swarup Goswami**

---
