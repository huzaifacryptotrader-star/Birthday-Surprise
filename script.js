const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

let yesSize = 28;

const messages = [
    "Are you sure? 🥺",
    "Please think again ❤️",
    "I'll buy you chocolates 🍫",
    "You're too cute to say no 😭",
    "Pretty please? 🥹",
    "Don't break my heart 💔",
    "Last chance... 😭❤️",
    "You have no choice now 😂"
];

let index = 0;

noBtn.addEventListener("click", () => {

    // Increase YES button size
    yesSize += 8;
    yesBtn.style.fontSize = yesSize + "px";
    yesBtn.style.padding = `${yesSize / 1.5}px ${yesSize}px`;

    // Show funny message
    message.innerText = messages[index % messages.length];
    index++;

    // Move NO button to a random position
    const maxX = window.innerWidth - noBtn.offsetWidth - 30;
    const maxY = window.innerHeight - noBtn.offsetHeight - 30;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

yesBtn.addEventListener("click", () => {

    document.body.innerHTML = `
    <div style="
        height:100vh;
        display:flex;
        justify-content:center;
        align-items:center;
        flex-direction:column;
        background:linear-gradient(135deg,#ff9ecf,#ffe6f2);
        text-align:center;
        font-family:Poppins;
        padding:20px;
    ">

        <h1 style="font-size:55px;color:#ff2e75;">
            🎉 HAPPY BIRTHDAY MY LOVE ❤️
        </h1>

        <h2 style="margin-top:20px;color:#444;">
            I knew you'd choose YES 😘
        </h2>

        <p style="
            margin-top:25px;
            max-width:700px;
            font-size:24px;
            line-height:1.8;
            color:#555;
        ">
            You are the best thing that has ever happened to me.
            Thank you for making every day beautiful.
            I hope your birthday is filled with love,
            happiness, and unforgettable memories.
            ❤️ I Love You Forever ❤️
        </p>

        <div style="font-size:90px;margin-top:30px;">
            🎂🎈🎉💖🥳
        </div>

    </div>
    `;
});