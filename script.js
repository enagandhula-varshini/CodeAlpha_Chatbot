async function sendMessage() {

    const userInput = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    // USER MESSAGE
    const userMessage = document.createElement("div");
    userMessage.classList.add("user-message");
    userMessage.innerText = message;

    chatBox.appendChild(userMessage);

    // BOT MESSAGE
    const botMessage = document.createElement("div");
    botMessage.classList.add("bot-message");
    botMessage.innerText = "Typing...";

    chatBox.appendChild(botMessage);

    userInput.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;

    // SMART REPLIES
    const text = message.toLowerCase();

    setTimeout(() => {

        // PYTHON
        if (text.includes("python")) {

            botMessage.innerText =
`Python is a powerful and beginner-friendly programming language.

It is widely used in:
• Artificial Intelligence
• Machine Learning
• Web Development
• Data Science
• Automation

Python is easy to understand because of its simple syntax.

Basic concepts:
1. Variables
2. Data Types
3. Loops
4. Functions
5. Conditions

Example:
print("Hello World")

Python is one of the most popular languages in the world.`;

        }

        // AI
        else if (text.includes("artificial intelligence") || text.includes("ai")) {

            botMessage.innerText =
`Artificial Intelligence (AI) is the simulation of human intelligence by machines.

AI allows computers to:
• Learn from data
• Make decisions
• Understand language
• Recognize images
• Solve problems

Applications:
• Chatbots
• Self-driving cars
• Recommendation systems
• Face recognition

AI is one of the fastest-growing technologies today.`;

        }

        // WEB DEVELOPMENT
        else if (text.includes("web development")) {

            botMessage.innerText =
`Web development is the process of building websites and web applications.

Main technologies:
• HTML → Structure
• CSS → Styling
• JavaScript → Functionality

Types:
1. Frontend Development
2. Backend Development
3. Full Stack Development

Popular frameworks:
• React
• Angular
• Node.js`;

        }

        // MACHINE LEARNING
        else if (text.includes("machine learning")) {

            botMessage.innerText =
`Machine Learning is a branch of AI that enables computers to learn from data.

Types:
• Supervised Learning
• Unsupervised Learning
• Reinforcement Learning

Applications:
• Spam detection
• Recommendation systems
• Predictive analysis
• Image recognition`;

        }

        // HTML
        else if (text.includes("html")) {

            botMessage.innerText =
`HTML stands for HyperText Markup Language.

It is used to create webpage structure.

HTML contains:
• Headings
• Paragraphs
• Images
• Buttons
• Forms

HTML is the foundation of web development.`;

        }

        // CSS
        else if (text.includes("css")) {

            botMessage.innerText =
`CSS stands for Cascading Style Sheets.

CSS is used to style webpages.

With CSS we can:
• Add colors
• Create layouts
• Add animations
• Make websites responsive`;

        }

        // JAVASCRIPT
        else if (text.includes("javascript")) {

            botMessage.innerText =
`JavaScript is used to make websites interactive.

JavaScript helps in:
• Handling button clicks
• Creating chatbots
• Form validation
• Dynamic content updates

It is one of the core web technologies.`;

        }

        // HELLO
        else if (text.includes("hello") || text.includes("hi")) {

            botMessage.innerText =
"Hello 👋 I am your Smart AI Chatbot. Ask me any technical or general topic.";

        }

        // DEFAULT
        else {

            botMessage.innerText =
`I am still learning 😊

Currently I can explain topics like:
• Python
• AI
• Machine Learning
• HTML
• CSS
• JavaScript
• Web Development

Try asking detailed questions related to technology.`;

        }

        chatBox.scrollTop = chatBox.scrollHeight;

    }, 1000);
}