
const chatBox = document.getElementById("chat-box");
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const newChatBtn = document.getElementById("new-chat");
const chatHistory = document.getElementById("chat-history");

let chats = JSON.parse(localStorage.getItem("zorChats")) || [];

function saveChats() {
    localStorage.setItem("zorChats", JSON.stringify(chats));
}

function addMessage(text, sender) {
    const message = document.createElement("div");

    message.classList.add("message");

    if (sender === "user") {
        message.classList.add("user-message");
    } else {
        message.classList.add("ai-message");
    }

    message.textContent = text;
    chatBox.appendChild(message);

    chatBox.scrollTop = chatBox.scrollHeight;
}

chatForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = userInput.value.trim();

    if (!text) return;

    const welcome = chatBox.querySelector(".welcome");
    if (welcome) welcome.remove();

    addMessage(text, "user");

    chats.push({
        role: "user",
        content: text
    });

    saveChats();

    addMessage("Hello! I am ZOR AI. AI connection will be added in the next step.", "ai");

    userInput.value = "";
});

newChatBtn.addEventListener("click", function() {
    chatBox.innerHTML = `
        <div class="welcome">
            <h1>Welcome to ZOR AI</h1>
            <p>Your Personal AI Assistant</p>
        </div>
    `;

    chats = [];
    saveChats();
    userInput.focus();
});
