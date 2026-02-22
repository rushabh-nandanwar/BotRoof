# BotRoof 🤖✨

**BotRoof** is a premium, full-stack chatbot application designed with a high-end cinematic aesthetic. It features a sleek dark mode UI, smooth interactive elements, and a robust backend powered by Node.js and MongoDB.

## 🌟 Key Features

- **Cinematic Dark UI**: A modern, glassmorphic design built with Tailwind CSS.
- **Micro-Animations**: Smooth entry animations and bouncing loaders for an enhanced user experience.
- **Smart Auto-Scrolling**: Chat automatically scrolls to the latest message.
- **Interactive Profile Icon**: Hover over the profile icon to see detailed user statistics with a glassmorphism card.
- **Persistent Messaging**: Messages are stored in MongoDB (User and Bot logs).
- **Responsive Design**: fully optimized for both desktop and mobile viewing.

## 🚀 Tech Stack

### Frontend
- **Framework**: React 19 (Vite)
- **Styling**: Tailwind CSS
- **Icons**: Lucide Icons
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (via Mongoose)
- **Environment**: Dotenv
- **Security**: CORS enabled

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/rushabh-nandanwar/BotRoof.git
cd BotRoof
```

### 2. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd Backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `Backend` directory and add your MongoDB URI:
   ```env
   PORT=4001
   MONGODB_URI=your_mongodb_connection_string
   ```
4. Start the server:
   ```bash
   npm start
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd Frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 📂 Project Structure

```text
BotRoof/
├── Backend/
│   ├── Controllers/   # Chat logic and response mapping
│   ├── Models/        # Mongoose schemas (User, Bot)
│   ├── Routes/        # API route definitions
│   └── index.js       # Server entry point
└── Frontend/
    ├── src/
    │   ├── components/# Bot.tsx (Main chat component)
    │   ├── App.tsx    # Root component
    │   └── index.css  # Tailwind styles
    └── package.json
```

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request if you have ideas for new features or improvements.

## 📄 License

This project is licensed under the MIT License.
