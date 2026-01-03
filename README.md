# 🔍 Code Reviewer

<div align="center">

![Code Reviewer](https://img.shields.io/badge/Code-Reviewer-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js)
![Google Gemini](https://img.shields.io/badge/Google-Gemini_AI-4285F4?style=for-the-badge&logo=google)

**An intelligent code review tool powered by Google Gemini AI**

[Features](#-features) • [Tech Stack](#-tech-stack) • [Installation](#-installation) • [Usage](#-usage) • [Configuration](#-configuration)


![Preview](image.png)

</div>

---

## 📖 About

Code Reviewer is a modern web application that helps developers improve their code quality by providing AI-powered code analysis. Simply paste or write your code, and let Google Gemini AI analyze it for potential issues, bugs, and optimization opportunities.

## ✨ Features

- 🤖 **AI-Powered Analysis** - Leverages Google Gemini AI for intelligent code review
- 💻 **Code Editor** - Built-in syntax highlighting and code editing capabilities
- 🎨 **Modern UI** - Clean, dark-themed interface for comfortable coding
- ⚡ **Real-time Review** - Get instant feedback on your code
- 🔧 **Multiple Language Support** - Review code written in various programming languages
- 📝 **Detailed Feedback** - Receive comprehensive explanations of issues and suggested fixes

## 🛠️ Tech Stack

### Frontend
- **React** (v19.2.0) - UI framework
- **Vite** (v7.2.4) - Build tool and dev server
- **Axios** (v1.13.2) - HTTP client for API calls
- **Prism.js** (v1.30.0) - Syntax highlighting
- **React Simple Code Editor** (v0.14.1) - Code editing component
- **React Markdown** (v10.1.0) - Markdown rendering
- **Rehype Highlight** (v7.0.2) - Code highlighting for markdown

### Backend
- **Node.js** with **Express** (v5.2.1) - Server framework
- **Google Generative AI** (v1.34.0) - Gemini API integration
- **CORS** (v2.8.5) - Cross-origin resource sharing
- **dotenv** (v17.2.3) - Environment variable management

## 📁 Project Structure

```
CODE_REVIEWER/
├── backend/
│   ├── node_modules/
│   ├── src/
│   │   ├── controller/
│   │   ├── routes/
│   │   └── services/
│   │       └── ai.services.js
│   ├── .env
│   ├── app.js
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   │   └── fonts/
│   │   │       └── unicode-00xx-square.ttf
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .eslintrc.config.js
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── README.md
│   └── vite.config.js
│
├── .gitignore
└── package-lock.json
```

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **Google Gemini API Key** ([Get one here](https://ai.google.dev/))

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/code-reviewer.git
cd code-reviewer
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
touch .env
```

Add your Google Gemini API key to the `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from root)
cd ../frontend

# Install dependencies
npm install
```

### 4. Start the Application

**Terminal 1 - Backend Server:**
```bash
cd backend
npm start
# Server will run on http://localhost:5000
```

**Terminal 2 - Frontend Development Server:**
```bash
cd frontend
npm run dev
# Frontend will run on http://localhost:5173
```

## ⚙️ Configuration

### Backend Configuration

Edit `backend/.env` to configure:

```env
# Google Gemini API Key (Required)
GEMINI_API_KEY=your_api_key_here

# Server Port (Optional, default: 5000)
PORT=5000

# CORS Origin (Optional, default: http://localhost:5173)
CORS_ORIGIN=http://localhost:5173
```

### Frontend Configuration

If your backend runs on a different port, update the API endpoint in `frontend/src/App.jsx` or create an environment configuration file.

## 💡 Usage

1. **Open the Application** - Navigate to `http://localhost:5173` in your browser
2. **Write or Paste Code** - Enter your code in the editor on the left panel
3. **Click "Review Code"** - Press the review button to analyze your code
4. **View Results** - The AI-generated review will appear on the right panel with:
   - Issues found in your code
   - Detailed explanations of problems
   - Suggested fixes and improvements
   - Best practice recommendations

## 🎯 Example

```javascript
function sum(){
  return 1 + i;
}
```

**AI Review Result:**
- ⚠️ **Undefined Variable**: Variable `i` is not defined
- 💡 **Suggestion**: Define `i` as a parameter or variable
- ✅ **Fixed Code**: `function sum(i){ return 1 + i; }`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- [Google Gemini AI](https://ai.google.dev/) for providing the AI capabilities
- [React](https://react.dev/) for the amazing frontend framework
- [Vite](https://vitejs.dev/) for the blazing fast build tool
- [Prism.js](https://prismjs.com/) for beautiful syntax highlighting

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.

---

<div align="center">

**⭐ Star this repository if you find it helpful!**

Made with ❤️ by developer, for developers

</div>
