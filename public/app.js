// ===== DOM ELEMENTS =====
const micBar     = document.getElementById('mic-bar');
const talkBtn    = document.getElementById('talk-btn');
const voiceStatus = document.getElementById('voice-status');

// ===== SPEECH SYNTHESIS =====
function speak(text) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate   = 1;
    utterance.volume = 1;
    utterance.pitch  = 1;
    window.speechSynthesis.speak(utterance);
}

function wishMe() {
    const hour = new Date().getHours();
    if      (hour >= 0  && hour < 12) speak("Good Morning Boss...");
    else if (hour >= 12 && hour < 17) speak("Good Afternoon...");
    else                               speak("Good Evening Sir...");
}

window.addEventListener('load', () => {
    speak("Initializing LEXES...");
    wishMe();
});

// ===== SPEECH RECOGNITION =====
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
        micBar.classList.add('listening');
        voiceStatus.textContent = 'Listening...';
    };

    recognition.onend = () => {
        micBar.classList.remove('listening');
    };

    recognition.onresult = (event) => {
        const transcript = event.results[event.resultIndex][0].transcript.trim();
        voiceStatus.textContent = transcript;
        takeCommand(transcript.toLowerCase());
    };

    recognition.onerror = (e) => {
        micBar.classList.remove('listening');
        voiceStatus.textContent = 'Error. Try again.';
        setTimeout(() => { voiceStatus.textContent = 'Click here to speak'; }, 2000);
    };
}

// Microphone click
micBar.addEventListener('click', () => {
    if (!recognition) {
        voiceStatus.textContent = 'Browser not supported';
        return;
    }
    voiceStatus.textContent = 'Listening...';
    recognition.start();
});

// ===== VOICE COMMANDS =====
function takeCommand(message) {
    if (message.includes('hi') || message.includes('hello') || message.includes('hey')) {
        speak("Hello Sir, How May I Help You?");
        voiceStatus.textContent = 'Hello Sir!';
    } else if (message.includes("open google")) {
        window.open("https://google.com", "_blank");
        speak("Opening Google...");
    } else if (message.includes("open youtube")) {
        window.open("https://youtube.com", "_blank");
        speak("Opening Youtube...");
    } else if (message.includes("open instagram")) {
        window.open("https://www.instagram.com", "_blank");
        speak("Opening Instagram...");
    } else if (message.includes("open github")) {
        window.open("https://github.com/", "_blank");
        speak("Opening GitHub...");
    } else if (message.includes("open facebook")) {
        window.open("https://facebook.com", "_blank");
        speak("Opening Facebook...");
    } else if (message.includes("play lofi")) {
        window.open("https://www.youtube.com/watch?v=L_3-8xPlAL4", "_blank");
        speak("Playing Lofi Music...");
    } else if (message.includes('what is') || message.includes('who is') || message.includes('what are')) {
        window.open(`https://www.google.com/search?q=${encodeURIComponent(message)}`, "_blank");
        speak("This is what I found on the internet regarding " + message);
    } else if (message.includes('wikipedia')) {
        window.open(`https://en.wikipedia.org/wiki/${encodeURIComponent(message.replace("wikipedia", "").trim())}`, "_blank");
        speak("This is what I found on Wikipedia regarding " + message);
    } else if (message.includes('time')) {
        const time = new Date().toLocaleString(undefined, { hour: "numeric", minute: "numeric" });
        speak("The current time is " + time);
        voiceStatus.textContent = 'Time: ' + time;
    } else if (message.includes('date')) {
        const date = new Date().toLocaleString(undefined, { month: "short", day: "numeric", year: "numeric" });
        speak("Today's date is " + date);
        voiceStatus.textContent = 'Date: ' + date;
    } else if (message.includes('calculator')) {
        window.open('Calculator:///');
        speak("Opening Calculator");
    } else {
        window.open(`https://www.google.com/search?q=${encodeURIComponent(message)}`, "_blank");
        speak("I found some information for " + message + " on Google");
    }
}

// ===== CHATBOT =====
async function sendMessage() {
    const inputEl   = document.getElementById("user-input");
    const userInput = inputEl.value.trim();
    if (!userInput) return;

    displayMessage(userInput, "user-message");
    inputEl.value = "";

    // Show typing indicator
    showTyping();

    const botResponse = await getBotResponse(userInput);
    removeTyping();
    displayMessage(botResponse || "Sorry, I couldn't get a response.", "bot-message");
}

async function getBotResponse(userInput) {
    try {
        const response = await fetch('/api/groq', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: userInput })
        });
        const data = await response.json();
        return data.response || data.error || "No response received.";
    } catch (err) {
        return "Connection error. Please try again.";
    }
}

function displayMessage(message, className) {
    const chatContainer  = document.getElementById("chat-container");
    const messageElement = document.createElement("div");
    messageElement.classList.add("message", className);
    messageElement.textContent = message;
    chatContainer.appendChild(messageElement);
    // Scroll after DOM paint so element height is known
    setTimeout(() => {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 0);
}

function showTyping() {
    const chatContainer = document.getElementById("chat-container");
    const el = document.createElement("div");
    el.classList.add("typing-indicator");
    el.id = "typing-indicator";
    el.innerHTML = '<span></span><span></span><span></span>';
    chatContainer.appendChild(el);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function removeTyping() {
    const el = document.getElementById("typing-indicator");
    if (el) el.remove();
}
