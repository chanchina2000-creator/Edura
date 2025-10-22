function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function selectSubject(subject) {
    const box = document.getElementById("chat-box");
    box.innerHTML += `<div class="message user">Men ${subject} fanini tanladim.</div>`;
    setTimeout(() => {
        box.innerHTML += `<div class="message bot">${subject} fani bo‘yicha savolingizni yozing.</div>`;
        box.scrollTop = box.scrollHeight;
    }, 600);
}

function sendMessage() {
    const input = document.getElementById("user-input");
    const box = document.getElementById("chat-box");
    const text = input.value.trim();
    if (text === "") return;

    box.innerHTML += `<div class="message user">${text}</div>`;
    input.value = "";

    setTimeout(() => {
        const response = "Bu savol hozircha demo rejimda ishlamoqda. Yaqinda AI yordamchi ulanadi 🤖";
        box.innerHTML += `<div class="message bot">${response}</div>`;
        box.scrollTop = box.scrollHeight;
    }, 800);
}

function handleKeyPress(event) {
    if (event.key === "Enter") sendMessage();
}
