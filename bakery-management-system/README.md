# 🎂 Bakery Management System

A full-stack bakery e-commerce web application with customer shopping features and admin dashboard for managing products, orders, and reviews.

## 📄 Abstract

The Bakery Management System is a full-stack web application designed to digitize and simplify bakery operations for both customers and administrators. The system provides an intuitive customer interface for browsing products, filtering by category and dietary preferences, placing orders, tracking order history, and submitting product reviews. In parallel, it offers a secure admin panel for managing product inventory, monitoring and updating order status, moderating customer reviews, and accessing dashboard-level operational insights.

The application is built using HTML, CSS, and JavaScript on the frontend, with Node.js and Express.js powering the backend services. MySQL is used as the relational database, and Sequelize ORM is used for model management and data access. Authentication and authorization are implemented using JWT and role-based access control to separate user and admin capabilities securely.

Overall, the project demonstrates a practical, modular, and scalable approach to developing an e-commerce management platform tailored to bakery workflows, while maintaining usability, data consistency, and secure access to critical business functions.

## ✨ Features

### Customer Features
- Browse bakery products by category (Cakes, Pastries, Brownies, Savoury, Gifting)
- Filter products by dietary type (Veg, Non-Veg, Eggless)
- Shopping cart functionality
- Secure checkout process
- User authentication (Login/Register)
- Write and view product reviews
- Order history tracking
- User profile management

### Admin Features
- Product management (Add, Edit, Delete)
- Order tracking and management
- Review moderation (Approve/Reject/Reply)
- Dashboard analytics
- Admin-only access control

## 🛠️ Tech Stack

**Frontend:**
- HTML5, CSS3, JavaScript (Vanilla)
- Responsive design (Mobile, Tablet, Desktop)
- Font Awesome icons

**Backend:**
- Node.js
- Express.js
- JWT Authentication
- Bcrypt (Password hashing)

**Database:**
- MySQL
- Sequelize ORM

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v14.0 or higher) - [Download](https://nodejs.org/)
- **MySQL** (v8.0 or higher) - [Download](https://dev.mysql.com/downloads/)
- **npm** (comes with Node.js)

## 🚀 Installation & Setup

### 1. Clone/Download the Project
```bash
cd bakery-management-system
```

### 2. Install Dependencies
```bash
npm install
```

This will install:
- express
- cors
- dotenv
- sequelize
- mysql2
- jsonwebtoken
- bcryptjs

### 3. Set Up MySQL Database

Open MySQL Workbench or MySQL command line and run:
```sql
CREATE DATABASE bakery_db;
```

### 4. Configure Environment Variables

Copy the example environment file:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=bakery_db
JWT_SECRET=your_secret_key_here
```

> **Important:** Never share your `.env` file! It contains sensitive credentials.

### 5. Sync Database (Create Tables)

Run the database synchronization script to create all tables:
```bash
node sync-db.js
```

This creates the following tables:
- Users
- Products
- Orders
- Reviews

### 6. (Optional) Seed Initial Data
```bash
node seed-data.js
```

### 7. Start the Server

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

You should see:
```
Server running on port 5000
Database connected...
```

### 8. Open in Browser

Navigate to:
```
http://localhost:5000
```

## 🔑 Default Login Credentials

**Admin Account:**
- Email: `admin@bakery.com`
- Password: `admin123`

**Customer Account:**
- Register a new account via the Login page

> **Security Note:** Change the admin password after first login in production!

## 📁 Project Structure

```
bakery-management-system/
├── config/
│   └── db.js                 # Database configuration
├── controllers/              # Business logic
│   ├── authController.js
│   ├── productController.js
│   ├── orderController.js
│   └── reviewController.js
├── middleware/               # Authentication & validation
│   ├── auth.js
│   └── isAdmin.js
├── models/                   # Database models
│   ├── User.js
│   ├── Product.js
│   ├── Order.js
│   └── Review.js
├── routes/                   # API endpoints
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── orderRoutes.js
│   └── reviewRoutes.js
├── public/                   # Frontend files
│   ├── css/
│   ├── js/
│   ├── index.html
│   ├── menu.html
│   ├── login.html
│   ├── admin.html
│   └── ...
├── .env                      # Environment variables (DO NOT COMMIT)
├── .env.example              # Environment template
├── .gitignore
├── package.json
├── server.js                 # Main server file
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Orders
- `GET /api/orders` - Get user orders
- `GET /api/orders/all` - Get all orders (Admin only)
- `POST /api/orders` - Create order
- `PUT /api/orders/:id` - Update order status (Admin only)

### Reviews
- `GET /api/reviews/:productId` - Get product reviews
- `POST /api/reviews` - Submit review
- `PUT /api/reviews/:id` - Moderate review (Admin only)

## 🐛 Troubleshooting

### Issue: "Cannot connect to database"
**Solution:** 
- Ensure MySQL is running
- Check credentials in `.env` file
- Verify database `bakery_db` exists

### Issue: "Port 5000 already in use"
**Solution:** 
- Change PORT in `.env` to 3000 or 8000
- Or stop the process using port 5000

### Issue: "Module not found"
**Solution:** 
```bash
npm install
```

### Issue: "Tables don't exist"
**Solution:** 
```bash
node sync-db.js
```

### Issue: "Authentication failed"
**Solution:** 
- Check JWT_SECRET is set in `.env`
- Clear browser localStorage
- Try logging in again

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Teena Jaiswal**

## 🙏 Acknowledgments

- Theobroma Bakery for design inspiration
- Font Awesome for icons
- Google Fonts for typography

---

**Happy Baking! 🍰**
