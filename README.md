# ☕ Coffee Rating Application

A modern and interactive Coffee Rating Application where users can explore different coffee varieties and vote for their favourite coffee. Each vote is stored and updated in a MongoDB database in real time.

## 🌐 Live Demo

**Live Website:** https://coffee-rating-app-imci.onrender.com/

## 📌 Project Overview

The Coffee Rating Application allows users to view a collection of coffee items, check their voting counts, and vote for their favourite coffee. The application uses a Node.js backend with MongoDB to store and manage voting data.

## ✨ Features

- Display a collection of coffee varieties.
- Vote for your favourite coffee.
- Real-time vote count updates.
- MongoDB database integration.
- Responsive and attractive user interface.
- REST API integration.
- Backend error handling.

## ☕ Coffee Menu

- Espresso
- Cappuccino
- Latte
- Americano
- Mocha
- Cold Coffee

## 🛠️ Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

**Deployment**
- Render

**Version Control**
- Git & GitHub

## 📂 Project Structure

```text
Coffee-Rating-App/
│
├── models/
│   └── coffeeModel.js
│
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## ⚙️ Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/GowthamR-2007/Coffee-Rating-App.git
```

2. Navigate to the project folder:

```bash
cd Coffee-Rating-App
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory:

```env
MONGO_URI=your_mongodb_connection_string
```

5. Start the application:

```bash
node server.js
```

6. Open your browser:

```text
http://localhost:5000
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/coffees` | Get all coffee items |
| POST | `/api/coffees/:id/vote` | Vote for a coffee |

## 🔒 Environment Variables

The application uses environment variables to securely manage MongoDB credentials.

Never upload your `.env` file or database credentials to GitHub.

## 🚀 Deployment

The application is deployed using Render and connected to MongoDB Atlas for persistent database storage.

**Live Application:** https://coffee-rating-app-imci.onrender.com

## 👨‍💻 Developer

**GitHub:** https://github.com/GowthamR-2007

---

⭐ If you like this project, consider giving the repository a star!

**Built with ❤️ and ☕**
