# SESD Workshop - Inventory Management System

This is a robust **Book Inventory Management System** backend built with **Node.js**, **Express**, **TypeScript**, and **MongoDB**. It follows a strict **Object-Oriented Programming (OOP)** architecture (`Controller` → `Service` → `Repository`) to ensure clean code, scalability, and maintainability.

## 🚀 Features

-   **Complete CRUD Operations**: Create, Read (Single/List), Update, Delete Books.
-   **Advanced Query Features**: Search, Filtering, Sorting, and Pagination.
-   **Authentication (Bonus)**: User Registration and Login with JWT and BCrypt.
-   **Clean OOP Structure**: Separation of concerns using Repository Pattern.
-   **Validation**: Robust error handling and input validation.
-   **TypeScript**: Fully typed codebase for better reliability.

## 🛠️ Tech Stack

-   **Runtime**: Node.js
-   **Framework**: Express.js
-   **Language**: TypeScript
-   **Database**: MongoDB (via Mongoose ODM)
-   **Auth**: JSON Web Tokens (JWT) & BCrypt

## 📂 Project Structure

```
src/
├── controllers/    # Handle HTTP Requests
├── services/       # Business Logic
├── repositories/   # Database Interactions (Mongoose wrappers)
├── models/         # Database Schemas & Interfaces
├── routes/         # API Routes using Express Router
├── middlewares/    # Custom Middlewares (Auth, Error Handling)
├── db/             # Database Connection
├── app.ts          # Express App setup
└── server.ts       # Entry Point
```

## ⚡ Getting Started

### Prerequisites

-   Node.js installed
-   MongoDB running locally or a cloud URI

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/YOUR_USERNAME/SESD_Workshop.git
    cd SESD_Workshop
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up environment variables:
    Create a `.env` file in the root directory:
    ```env
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/sesd-workshop
    JWT_SECRET=your_super_secret_key
    ```

4.  Run the development server:
    ```bash
    npm run dev
    ```

5.  Build and run for production:
    ```bash
    npm run build
    npm start
    ```

## 🔌 API Endpoints

### 📚 Books
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/books` | Get all books (supports pagination, sort, filter) | No |
| `GET` | `/api/books/:id` | Get single book details | No |
| `POST` | `/api/books` | Create a new book | **Yes** |
| `PUT` | `/api/books/:id` | Update a book | **Yes** |
| `DELETE` | `/api/books/:id` | Delete a book | **Yes** |

### 🔐 Authentication
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Login and get Token |

## 🧪 OOP Principles Implemented

1.  **Encapsulation**: Using Classes for Controllers and Services.
2.  **Inheritance**: `BookRepository` and `UserRepository` extend a generic `BaseRepository`.
3.  **Abstraction**: Services hide complex business logic from Controllers.
