# LocalCart - Hyper-Local E-Commerce Platform

A modern, full-stack e-commerce platform connecting local sellers with buyers in their community. Built with FastAPI (Python) backend and React + TypeScript frontend.

## 🌟 Features

### For Buyers
- Browse products from multiple local sellers
- Search and filter by category
- Add products to cart
- Place orders and track order history
- Secure authentication

### For Sellers
- Create and manage product listings
- Upload product images
- Track inventory
- View orders for your products
- Dedicated seller dashboard

### For Admins
- Manage all users
- View all orders
- Block/unblock sellers
- Comprehensive admin panel

## 🛠️ Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **PostgreSQL** - Relational database (Neon)
- **SQLAlchemy** - ORM for database operations
- **JWT** - Secure authentication
- **Cloudinary** - Image storage and management

### Frontend
- **React** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Router** - Client-side routing

## 📁 Project Structure

```
Ecommerce Website/
├── backend/
│   ├── app/
│   │   ├── routes/          # API endpoints
│   │   ├── models.py        # Database models
│   │   ├── schemas.py       # Pydantic schemas
│   │   ├── auth.py          # Authentication logic
│   │   ├── database.py      # Database connection
│   │   └── cloudinary_config.py
│   ├── main.py              # FastAPI application
│   ├── requirements.txt     # Python dependencies
│   └── Dockerfile           # Docker configuration
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── context/         # React contexts
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── App.tsx          # Main app component
│   │   └── main.tsx         # Entry point
│   ├── tailwind.config.js   # Tailwind configuration
│   └── package.json         # Node dependencies
└── database/
    └── schema.sql           # Database schema
```

## 🚀 Getting Started

### Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL database (or Neon account)
- Cloudinary account (for image uploads)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file:
```bash
cp .env.example .env
```

5. Update `.env` with your credentials:
```
DATABASE_URL=postgresql://user:password@host/database
SECRET_KEY=your-secret-key
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

6. Run the server:
```bash
uvicorn main:app --reload
```

Backend will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env`:
```
VITE_API_URL=http://localhost:8000
```

5. Run the development server:
```bash
npm run dev
```

Frontend will be available at `http://localhost:5173`

## 📊 Database Setup

1. Create a PostgreSQL database on [Neon](https://neon.tech)
2. Run the schema from `database/schema.sql`
3. Update `DATABASE_URL` in backend `.env`

## 🎨 Key Features Implementation

### Authentication
- JWT-based authentication
- Role-based access control (buyer/seller/admin)
- Protected routes on frontend

### Product Management
- CRUD operations for sellers
- Image upload via Cloudinary
- Category filtering and search

### Shopping Cart
- Local storage persistence
- Quantity management
- Real-time total calculation

### Order Processing
- Inventory management
- Order status tracking
- Order history for buyers and sellers

## 🌐 Deployment

### Database (Neon)
1. Create account at [neon.tech](https://neon.tech)
2. Create new project
3. Copy connection string to backend `.env`

### Backend (Render)
1. Create account at [render.com](https://render.com)
2. Create new Web Service
3. Connect your repository
4. Set environment variables
5. Deploy

### Frontend (Vercel)
1. Create account at [vercel.com](https://vercel.com)
2. Import your repository
3. Set `VITE_API_URL` to your backend URL
4. Deploy

### Images (Cloudinary)
1. Create account at [cloudinary.com](https://cloudinary.com)
2. Get API credentials from dashboard
3. Add to backend `.env`

## 📝 API Documentation

Once the backend is running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## 🎯 Default User Roles

- **Buyer**: Can browse products, add to cart, and place orders
- **Seller**: Can manage their products and view their orders
- **Admin**: Can manage users, orders, and sellers

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- CORS configuration
- SQL injection prevention via SQLAlchemy ORM
- Input validation with Pydantic

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, please open an issue in the repository.

---

Built with ❤️ using FastAPI and React
