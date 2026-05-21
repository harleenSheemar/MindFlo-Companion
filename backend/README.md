# Food Ordering System Backend

This is the backend API for the Food Ordering System application, built with Node.js, Express, and MongoDB.

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory with the following variables:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/food-ordering-system
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRATION=7d
```

3. Start the server:
```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

4. Seed the database with sample menu items:
```bash
node src/seeds/menuSeeder.js
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get token
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Menu Items
- `GET /api/menu` - Get all menu items
- `GET /api/menu/:id` - Get a specific menu item
- `POST /api/menu` - Create a new menu item (admin only)
- `PUT /api/menu/:id` - Update a menu item (admin only)
- `DELETE /api/menu/:id` - Delete a menu item (admin only)

### Orders
- `POST /api/orders` - Create a new order (protected)
- `GET /api/orders` - Get all orders for logged in user (protected)
- `GET /api/orders/:id` - Get a specific order (protected)
- `PUT /api/orders/:id/status` - Update order status (admin only)
- `PUT /api/orders/:id/cancel` - Cancel an order (protected)