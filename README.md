# My Awesome Blog

Welcome to **My Awesome Blog**, a sleek and modern blogging platform designed for developers, writers, and creators. This full-stack application provides a seamless experience for managing and showcasing your content, with a powerful backend and a beautiful, intuitive frontend.

## ✨ Features

- **Dynamic Frontend**: A responsive and user-friendly interface built with modern web technologies.
- **RESTful API**: A robust backend powered by Node.js and Express, providing a complete set of endpoints for managing posts.
- **CRUD Operations**: Full support for creating, reading, updating, and deleting blog posts.
- **Search and Pagination**: Easily find and navigate through posts with built-in search and pagination.
- **Clean Codebase**: A well-structured and easy-to-understand codebase, perfect for learning and extending.

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or later)
- [npm](https://www.npmjs.com/)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/blogging-app.git
    cd blogging-app
    ```

2.  **Install backend dependencies:**
    ```bash
    cd blog-backend
    npm install
    ```

3.  **Install frontend dependencies:**
    (No frontend dependencies to install)

### Running the Application

1.  **Start the backend server:**
    ```bash
    cd blog-backend
    npm run dev
    ```
    The server will start on `http://localhost:3000`.

2.  **Open the frontend:**
    Open the `frontend/index.html` file in your browser to view the application.

## 🛠️ Technologies Used

- **Backend**:
  - [Node.js](https://nodejs.org/)
  - [Express](https://expressjs.com/)
  - [CORS](https://www.npmjs.com/package/cors)
  - [nodemon](https://www.npmjs.com/package/nodemon)

- **Frontend**:
  - HTML5
  - CSS3
  - JavaScript (ES6 Modules)

## 📂 Project Structure

```
blogging-app/
├── blog-backend/
│   ├── data/
│   │   └── posts.json
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── package.json
│   └── ...
├── frontend/
│   ├── app.js
│   ├── dashboard.html
│   ├── index.html
│   ├── post.html
│   ├── script.js
│   └── style.css
└── README.md
```

---

Thank you for checking out My Awesome Blog! We hope you enjoy using it as much as we enjoyed building it.
