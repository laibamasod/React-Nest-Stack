# Collective Project

A full-stack web application built with NestJS backend and React frontend.

## 🏗️ Project Structure

```
collective/
├── collective_backend/     # NestJS Backend API
├── collective/            # React Frontend Application
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- PostgreSQL (for backend database)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd collective_backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your database and API configurations
   ```

4. Set up the database:
   ```bash
   npx prisma generate
   npx prisma db push
   npx prisma db seed
   ```

5. Start the development server:
   ```bash
   npm run start:dev
   ```

The backend will be available at `http://localhost:3000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd collective
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173`

## 🛠️ Technology Stack

### Backend (`collective_backend/`)
- **Framework**: NestJS
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with Firebase Admin
- **API Documentation**: Swagger/OpenAPI
- **Testing**: Jest

### Frontend (`collective/`)
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **UI Library**: Material-UI (MUI)
- **State Management**: React Query (TanStack Query)
- **Routing**: React Router DOM
- **Forms**: React Hook Form with Yup validation
- **Charts**: ApexCharts and Recharts
- **Internationalization**: i18next
- **Testing**: Vitest

## 📁 Key Features

### Backend Features
- RESTful API with NestJS
- Database management with Prisma
- JWT authentication
- File upload handling
- API documentation with Swagger
- Comprehensive testing setup

### Frontend Features
- Modern React application with TypeScript
- Material-UI components for consistent design
- Responsive layout
- Form handling with validation
- Data visualization with charts
- Internationalization support
- File upload capabilities

## 🧪 Testing

### Backend Testing
```bash
cd collective_backend
npm run test          # Unit tests
npm run test:e2e      # End-to-end tests
npm run test:cov      # Coverage report
```

### Frontend Testing
```bash
cd collective
npm run test          # Run tests with Vitest
```

## 📦 Build & Deployment

### Backend Build
```bash
cd collective_backend
npm run build
npm run start:prod
```

### Frontend Build
```bash
cd collective
npm run build
npm run preview
```

## 🔧 Development Scripts

### Backend Scripts
- `npm run start:dev` - Start development server with hot reload
- `npm run build` - Build the application
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

### Frontend Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## 📚 API Documentation

When the backend is running, you can access the API documentation at:
- Swagger UI: `http://localhost:3000/api`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests to ensure everything works
5. Submit a pull request

## 📄 License

This project is private and unlicensed.

## 🆘 Support

For support and questions, please refer to the individual README files in each directory:
- [Backend README](./collective_backend/README.md)
- [Frontend README](./collective/README.md)
