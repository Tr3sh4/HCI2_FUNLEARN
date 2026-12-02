# 🎨 FunLearn – Learning App for Kids

**FunLearn** is a fun and colorful learning app for young children. It helps kids learn the **alphabet, numbers, writing, and reading** through games, quizzes, stories, and drawing, while parents can follow their child's progress in a **Parental Dashboard**.

This project was made at the **Technological Institute of the Philippines – Quezon City**.

---

## ✨ Features

### 👧 For Kids
- **Mini Quizzes** – Alphabet and Numbers quizzes with **Easy, Medium, and Hard** levels, a **30-second timer**, and a saved **best score**
- **Practice Writing** – trace letters and numbers, and type words
- **StoryTime Adventures** – short stories that can be **read aloud** using text-to-speech
- **Musical Drawing** – draw on a canvas while music plays

### 👨‍👩‍👧 For Parents
- **Parental Dashboard** – view the child's learning activities and progress

### 🔐 Account
- **Login** and **Registration** screens

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Framework | Ionic React |
| Language | TypeScript (TSX) |
| UI Library | React 16 |
| Navigation | React Router |
| Mobile Runtime | Capacitor |
| Styling | CSS |

---

## 📂 Project Structure

```
HCI2_FUNLEARN/
├── public/              # index.html, icons, and images
├── src/
│   ├── components/      # Footer and shared components
│   ├── pages/           # All app screens (login, dashboard, quizzes, stories, drawing, writing)
│   ├── theme/           # Colors and theme variables
│   ├── App.tsx          # Routes for all screens
│   └── index.tsx        # App start point
├── capacitor.config.json
├── ionic.config.json
└── package.json
```

---

## 🚀 How to Run

1. Install [Node.js](https://nodejs.org/) (version 16 recommended).

2. **Download the project**
   Click the green **Code** button, then **Download ZIP**, and unzip it.

3. **Install packages**
   ```bash
   npm install
   ```

4. **Start the app**
   ```bash
   npm start
   ```

5. Open **`http://localhost:3000`** in your browser.

> 💡 If you use Node.js 17 or newer and get an `ERR_OSSL_EVP_UNSUPPORTED` error, run this first:
> - Windows: `set NODE_OPTIONS=--openssl-legacy-provider`
> - Mac/Linux: `export NODE_OPTIONS=--openssl-legacy-provider`
