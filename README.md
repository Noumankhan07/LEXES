# LEXES 🤖

**LEXES** is an AI-powered web application that provides intelligent conversational responses using the **Groq API**. The project is built with **Node.js, Express.js, EJS, and Groq SDK** and provides a simple interface for interacting with an AI model.

## 🚀 Features

* 🤖 AI-powered conversational responses
* ⚡ Fast responses using the Groq API
* 💬 Simple and interactive chat interface
* 🌐 Express.js backend
* 🎨 EJS-based frontend rendering
* 🔌 REST API endpoint for AI requests
* 🔐 Environment-variable based API key configuration
* 📱 Responsive web interface

## 🛠️ Technologies Used

* **Node.js** – JavaScript runtime
* **Express.js** – Backend web framework
* **EJS** – Template engine
* **Groq SDK** – AI API integration
* **JavaScript** – Application logic
* **HTML/CSS** – User interface
* **npm** – Package management

## 📂 Project Structure

```text
LEXES/
│
├── packages/
├── public/
│   └──             # Static files such as CSS, JavaScript and assets
│
├── views/
│   └── index.ejs   # Main frontend page
│
├── server.js       # Express server and Groq API integration
├── package.json    # Project configuration and dependencies
├── package-lock.json
├── .gitignore
└── README.md
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/Noumankhan07/LEXES.git
```

### 2. Navigate to the project directory

```bash
cd LEXES
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the environment variables

Create a `.env` file in the root directory:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b
```

> **Important:** Never commit your `.env` file or expose your API key publicly.

### 5. Start the application

```bash
npm start
```

The application will run at:

```text
http://localhost:5000
```

## 🔄 How It Works

The application follows this basic flow:

```text
User
  │
  ▼
Web Interface
  │
  ▼
Express.js Server
  │
  ▼
/api/groq Endpoint
  │
  ▼
Groq API
  │
  ▼
AI Model
  │
  ▼
Generated Response
  │
  ▼
User Interface
```

The frontend sends the user's message to the Express backend through the `/api/groq` endpoint. The backend sends the request to the configured Groq model and returns the generated response to the frontend.

## 🔌 API Endpoint

### POST `/api/groq`

Used to send a message to the AI model.

**Request:**

```json
{
  "message": "Hello, how can you help me?"
}
```

**Response:**

```json
{
  "response": "Hello! How can I help you today?"
}
```

## 🧠 AI Integration

LEXES uses the **Groq SDK** to communicate with an AI model. The model can be configured using the `GROQ_MODEL` environment variable.

If no model is specified, the application uses:

```text
openai/gpt-oss-20b
```

## 🔐 Environment Variables

| Variable       | Description                            |
| -------------- | -------------------------------------- |
| `GROQ_API_KEY` | API key used to authenticate with Groq |
| `GROQ_MODEL`   | AI model used for generating responses |

## 📦 Main Dependencies

The project uses:

```text
express
ejs
groq
groq-sdk
portfinder
```

These dependencies are defined in the project's `package.json`.

## 🌐 Live Demo

**Live Application:**
https://lexes.vercel.app/

## 🎯 Project Objective

The main objective of LEXES is to demonstrate how modern web technologies can be integrated with generative AI APIs to build an interactive AI-powered application.

The project provides practical experience with:

* REST API development
* Backend development with Node.js
* AI API integration
* Environment variable management
* Frontend-backend communication
* Asynchronous JavaScript
* Web application deployment

## 🔮 Future Improvements

Possible future enhancements include:

* User authentication
* Chat history
* Multiple AI model selection
* Conversation memory
* Markdown response support
* Code syntax highlighting
* Voice input and output
* Improved responsive UI
* Database integration
* User profiles and personalized conversations

## 👨‍💻 Author

**Nouman Khan**

GitHub:
https://github.com/Noumankhan07

## ⭐ Support

If you find this project useful or interesting, consider giving the repository a ⭐ on GitHub.

---

**LEXES – AI-powered conversations made simple.**
