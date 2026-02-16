🚀 AI Code Reviewer (CLI)

An intelligent AI-powered CLI tool that automatically scans your project files, detects issues, and suggests improvements to improve code quality.

Built for developers who want fast, automated code reviews directly from the terminal.

✨ Features

🔍 Automatic project scanning

🤖 AI-powered code analysis

🛠 Detects code issues and bad practices

⚡ Suggests optimizations and fixes

📊 Improves overall code quality

💻 Clean CLI output inside VS Code terminal

🔌 Supports multiple AI providers (Ollama, Gemini)

🧠 How It Works

User runs the CLI command

Tool scans project files

Selected AI model reviews code

Issues and improvements are generated

Results displayed in terminal

📦 Project Structure
.
├── Providers/
│   ├── Gemini.js
│   └── Ollama.js
├── Tester/
│   ├── index.html
│   └── script.js
├── index.js
├── package.json
└── .env
⚙️ Installation

Clone the repository:

git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO

Install dependencies:

npm install
🔑 Environment Setup

Create a .env file and add your API keys:

GEMINI_API_KEY=your_key_here

(Only needed if using Gemini)

▶️ Usage

Run the AI reviewer from terminal:

node index.js ./Tester ollama

or

node index.js ./Tester gemini
🖥 Example Output
🤖 AI PROJECT REVIEW (CLI)
─────────────────────────
Using ollama (codellama:7b)
✔ Ollama is running

📁 Scanning files...
Found 2 files

[1/2] 🔍 index.html
🧠 Reviewing...

✔ Issues detected: 3
✔ Fixing unused variables
✔ Improving error handling
✔ Code quality improved: +27%
🛠 Tech Stack

Node.js

JavaScript

Ollama

Gemini API

VS Code Terminal
