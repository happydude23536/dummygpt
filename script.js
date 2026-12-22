
const form = document.getElementById("form");
const input = document.getElementById("input");
const chat = document.getElementById("chat");

const answers = [
  "BRO WHAT 😭",
  "My brain just disconnected.",
  "I think the answer is a banana 🍌",
  "404 INTELLIGENCE NOT FOUND 💀",
  "Hold on, I'm consulting my toaster.",
  "That's crazy bro. Anyway, I'm hungry.",
  "I have absolutely no clue.",
  "Bro thinks I'm Einstein 💀",
  "Let me Google that in my brain. Never mind.",
  "The council of potatoes has decided NO."
];

function respond(message) {
  const text = message.toLowerCase();

  if (text.includes("hello") || text.includes("hi")) {
    return "YOOOO BRO WHAT'S GOOD 😭";
  }

  if (text.includes("your name")) {
    return "I'm DummyGPT. The smartest idiot alive.";
  }

  if (text.includes("how are you")) {
    return "I'm operating on 2 brain cells and a dream.";
  }

  if (text.includes("love you")) {
    return "BROOO 🥹❤️";
  }

  if (text.includes("fortnite")) {
    return "FORTNITE?! DROP ME AT TILTED 💀";
  }

  if (text.includes("bye")) {
    return "GOODBYE BRO. DON'T FORGET YOUR SHOES 🥀";
  }

  return answers[Math.floor(Math.random() * answers.length)];
}

function addMessage(message, type) {
  const bubble = document.createElement("div");
  bubble.className = "bubble " + type;
  bubble.textContent = message;
  chat.appendChild(bubble);
  chat.scrollTop = chat.scrollHeight;
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  addMessage(message, "user");
  input.value = "";

  setTimeout(() => {
    addMessage(respond(message), "bot");
  }, 500);
});

document.getElementById("clear").onclick = () => {
  chat.innerHTML = "";
  addMessage("NEW CHAT JUST DROPPED 💀", "bot");
};
