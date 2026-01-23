
🍴 Restaurant Management API
A robust, production-ready RESTful API designed to streamline restaurant operations, including menu management, order processing, and user authentication. Built with the MERN stack (Node/Express/Mongo), this project demonstrates clean architecture, secure authentication, and CRUD operations.

🚀 Key Features
 * User Authentication: Secure Signup and Login using JWT (JSON Web Tokens) and password hashing with Bcrypt.
 * Role-Based Access: Specialized endpoints for Admins (managing menu) and Customers (placing orders).
 * Menu Management: Full CRUD capabilities for food items including categories and pricing.
 * Order Workflow: Real-time order placement and status tracking.
 * Data Validation: Strict schema validation using Mongoose.
🛠️ Tech Stack
 * Backend: Node.js, Express.js
 * Database: MongoDB (via Mongoose ODM)
 * Security: JWT, BcryptJS
 * Tools: Postman (Testing), Git

📖 API Documentation
1. Authentication Endpoints
Register User
 * Endpoint: POST /api/auth/register
 * Body:
<!-- end list -->
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}

 * Success Response (201):
<!-- end list -->
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI..."
}

Login User
 * Endpoint: POST /api/auth/login
 * Body:
<!-- end list -->
{
  "email": "john@example.com",
  "password": "securepassword123"
}

 * Success Response (200): Returns JWT token for authorized requests.
2. Menu Endpoints
Get All Menu Items
 * Endpoint: GET /api/menu
 * Output:
<!-- end list -->
[
  {
    "_id": "60d5ec...",
    "name": "Margherita Pizza",
    "category": "Main Course",
    "price": 12.99,
    "description": "Classic cheese and tomato"
  }
]

Add Menu Item (Admin Only)
 * Endpoint: POST /api/menu
 * Header: Authorization: Bearer <token>
 * Body:
<!-- end list -->
{
  "name": "Garlic Bread",
  "category": "Starter",
  "price": 5.50
}

3. Order Endpoints
Place an Order
 * Endpoint: POST /api/orders
 * Header: Authorization: Bearer <token>
 * Body:
<!-- end list -->
{
  "items": [
    { "menuItemId": "60d5ec...", "quantity": 2 }
  ],
  "totalAmount": 25.98
}

 * Output:
<!-- end list -->
{
  "orderId": "ORD12345",
  "status": "Pending",
  "estimatedTime": "30 mins"
}

 Installation & Setup
 * Clone the repository:
   git clone https://github.com/Robinbisht394/Restaurant_Management_API.git
cd Restaurant_Management_API

 * Install dependencies:
   npm install

 * Environment Variables:
   Create a .env file in the root directory and add:
   PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key

 * Run the application:
   # Development mode
npm run dev

# Production mode
npm start

 Project Structure
├── config/         # Database connection
├── controllers/    # Request handling logic
├── models/         # Mongoose Schemas
├── routes/         # API Route definitions
├── middleware/     # Auth & Error handling
└── server.js       # Entry point

👨‍💻 Author
Robin Bisht
 * GitHub: @Robinbisht394
 * LinkedIn: [Your LinkedIn Profile]
If you find this project useful, feel free to give it a ⭐!
