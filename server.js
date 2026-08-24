const express = require('express');
const bodyParser = require('body-parser');
const Groq = require("groq-sdk");
const path = require('path');

// Load environment variables from .env file programmatically
try {
  process.loadEnvFile();
} catch (error) {
  // Silent fallback if .env does not exist
}

const PORT = 5000;

const app = express();

const apiKey = process.env.GROQ_API_KEY;
if (!apiKey) {
  throw new Error("GROQ_API_KEY is missing. Add it to your .env file.");
}

const groq = new Groq({ apiKey });

app.use(bodyParser.json());

// Set 'ejs' as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

// Route to handle incoming requests from the frontend
app.post('/api/groq', async (req, res) => {
  const userInput = req.body.message;

  try {
    const botResponse = await getBotResponse(userInput);
    res.json({ response: botResponse });
  } catch (error) {
    console.error('Error getting bot response:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

async function getBotResponse(userInput) {
  const model = process.env.GROQ_MODEL || "openai/gpt-oss-20b";
  const chatCompletion = await groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: userInput,
      },
    ],
    model: model,
  });

  const botResponse = chatCompletion.choices[0]?.message?.content;

  // If botResponse is undefined, return a default response
  if (!botResponse) {
    return "Sorry, I couldn't understand your question.";
  }

  return botResponse;
}

app.get("/", (req, res) => {
  res.render("index"); // Assuming your HTML file is named "index.ejs"
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
