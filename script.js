document.addEventListener("DOMContentLoaded", function () {

    console.log("Chatbot loaded");

    const chatBox = document.getElementById("chatBox");
    const input = document.getElementById("userInput");
    const button = document.getElementById("sendBtn");

   async function addMessage(text, type) {
        const msg = document.createElement("div");
        msg.textContent = text;

        msg.style.margin = "5px";
        msg.style.padding = "8px";
        msg.style.borderRadius = "5px";
        msg.style.maxWidth = "80%";

        if (type === "user") {
            msg.style.background = "#00c896";
            msg.style.alignSelf = "flex-end";
        } else {
            msg.style.background = "#333";
            msg.style.alignSelf = "flex-start";
        }

        chatBox.appendChild(msg);
    }

async function botReply(message) {
    try {
        const res = await fetch("http://localhost:3000/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message })
        });

        const data = await res.json();
        return data.reply;

    } catch (err) {
        return "AI server not running ⚠️";
    }
}

  async function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, "user");

    const typing = document.createElement("div");
    typing.textContent = "AI is thinking...";
    chatBox.appendChild(typing);

    chatBox.scrollTop = chatBox.scrollHeight;

    const reply = await botReply(text);

    typing.remove();
    addMessage(reply, "bot");

    input.value = "";
}

    button.addEventListener("click", sendMessage);

    input.addEventListener("keypress", function (e) {
        if (e.key === "Enter") sendMessage();
    });

});