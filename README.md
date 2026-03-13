# 🛒 E-Commerce Backend Platform

A scalable **E-Commerce Backend API** built using **Node.js, Express.js, and MongoDB**.  
This project provides core backend functionality required for an online shopping platform including authentication, product management, cart operations, and order processing.

---

## 🚀 Features

### 🔐 Authentication
- User Registration
- User Login
- JWT-based Authentication

### 📦 Product Management
- Add Product
- Get All Products
- Get Single Product

### 🛒 Cart System
- Add Product to Cart
- View Cart Items
- Remove Product from Cart

### 📑 Order System
- Place Order
- Order History
- Automatic Cart Clearing after Order

### 📧 Email Notification
- Order confirmation email sent to users after successful checkout using **Nodemailer**

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|--------|
| Node.js | Backend runtime |
| Express.js | API framework |
| MongoDB | Database |
| Mongoose | MongoDB ODM |
| JWT | Authentication |
| Nodemailer | Email notifications |

---

## 📂 Project Structure
backend
│
├── controllers
│ ├── authController.js
│ ├── productController.js
│ ├── cartController.js
│ └── orderController.js
│
├── models
│ ├── User.js
│ ├── Product.js
│ ├── Cart.js
│ └── Order.js
│
├── routes
│ ├── authRoutes.js
│ ├── productRoutes.js
│ ├── cartRoutes.js
│ └── orderRoutes.js
│
├── utils
│ └── sendEmail.js
│
├── server.js
└── package.json

---

## ⚙️ Installation

Clone the repository:
git clone https://github.com/yourusername/ecommerce-platform.git


Install dependencies:


npm install


Run the server:


npm run dev


Server will start on:


http://localhost:5000


---

## 📌 API Modules

### Authentication

POST /api/auth/register
POST /api/auth/login


### Products

POST /api/products/add
GET /api/products
GET /api/products/:id


### Cart

POST /api/cart/add
GET /api/cart/:userId
DELETE /api/cart/remove/:cartItemId


### Orders

POST /api/orders/place
GET /api/orders/:userId


---

## 🔮 Future Improvements

- React Frontend Store
- Payment Gateway Integration
- Product Image Upload
- Admin Dashboard
- Deployment with Docker / Cloud

---

## 👨‍💻 Author

**Rajesh**

Computer Science Student  
Backend Developer (Node.js)

---

⭐ If you like this project, feel free to give it a star!