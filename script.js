
// AI Prompt Quality Checker JavaScript

// Get HTML elements
const promptInput = document.getElementById("promptInput");
const checkBtn = document.getElementById("checkBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");

const scoreElement = document.getElementById("score");
const ratingElement = document.getElementById("rating");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const componentResults =
    document.getElementById("componentResults");

const suggestionList =
    document.getElementById("suggestionList");

const results = document.getElementById("results");
const emptyState = document.getElementById("emptyState");
const errorMessage = document.getElementById("errorMessage");

// Keywords for five prompt components
const components = [
    {
        name: "Role",
        keywords: [
            "act as",
            "you are",
            "role:",
            "as an expert",
            "as a teacher",
            "as a professor"
        ],
        suggestion:
            "Add a role. Example: Act as an experienced teacher."
    },

    {
        name: "Task",
        keywords: [
            "task:",
            "explain",
            "describe",
            "create",
            "write",
            "analyze",
            "summarize",
            "generate",
            "design"
        ],
        suggestion:
            "Clearly explain what you want the AI to do."
    },

    {
        name: "Context",
        keywords: [
            "context:",
            "i am",
            "i'm",
            "college student",
            "background",
            "preparing for",
            "audience",
            "semester"
        ],
        suggestion:
            "Provide background information about your situation."
    },

    {
        name: "Constraints",
        keywords: [
            "constraints:",
            "avoid",
            "do not",
            "don't",
            "must",
            "should",
            "use simple",
            "keep it",
            "without"
        ],
        suggestion:
            "Add rules such as using simple English or avoiding jargon."
    },

    {
        name: "Output Format",
        keywords: [
            "output format",
            "format:",
            "table",
            "bullet points",
            "step-by-step",
            "numbered list",
            "paragraph",
            "checklist"
        ],
        suggestion:
            "Specify the desired output format, such as a table or bullet points."
    }
];

// Sample prompt
const samplePrompt = `ROLE:
Act as an experienced computer science professor.

TASK:
Explain Artificial Intelligence and its applications in real life.

CONTEXT:
I am a college student preparing for my semester examination.

CONSTRAINTS:
Use simple English, provide practical examples, and avoid unnecessary technical jargon.

OUTPUT FORMAT:
Present the answer in step-by-step explanation.`;

// Check whether a component is present
function detectComponent(prompt, keywords) {

    const lowerPrompt = prompt.toLowerCase();

    return keywords.some(keyword =>
        lowerPrompt.includes(keyword.toLowerCase())
    );
}

// Get rating based on score
function getRating(score) {

    if (score === 100) {
        return "Excellent";
    }
    else if (score >= 80) {
        return "Very Good";
    }
    else if (score >= 60) {
        return "Good";
    }
    else if (score >= 40) {
        return "Average";
    }
    else {
        return "Needs Improvement";
    }
}

// Main checking function
function checkPrompt() {

    const prompt = promptInput.value.trim();

    // Validate empty input
    if (prompt === "") {

        errorMessage.textContent =
            "Please enter a prompt before checking!";

        results.hidden = true;
        emptyState.hidden = false;

        return;
    }

    errorMessage.textContent = "";

    emptyState.hidden = true;
    results.hidden = false;

    let score = 0;

    componentResults.innerHTML = "";
    suggestionList.innerHTML = "";

    // Check all five components
    components.forEach(component => {

        const detected = detectComponent(
            prompt,
            component.keywords
        );

        const item = document.createElement("div");
        item.classList.add("component");

        const name = document.createElement("span");
        const marks = document.createElement("span");

        name.textContent = component.name;

        if (detected) {

            score += 20;

            item.classList.add("detected");

            name.textContent += " ✓";
            marks.textContent = "+20 marks";

        } else {

            item.classList.add("missing");

            name.textContent += " ✗";
            marks.textContent = "0 marks";

            // Add improvement suggestion
            const suggestion = document.createElement("li");

            suggestion.textContent = component.suggestion;

            suggestionList.appendChild(suggestion);
        }

        item.appendChild(name);
        item.appendChild(marks);

        componentResults.appendChild(item);
    });

    // Display final score
    scoreElement.textContent = score;

    // Display rating
    ratingElement.textContent = getRating(score);

    // Animate progress bar
    progressBar.style.width = "0%";

    requestAnimationFrame(() => {
        progressBar.style.width = score + "%";
    });

    progressText.textContent = score + "%";

    // Show message when all components are detected
    if (score === 100) {

        const suggestion = document.createElement("li");

        suggestion.textContent =
            "Excellent! All five components were detected.";

        suggestionList.appendChild(suggestion);
    }
}

// Load sample prompt
function loadSamplePrompt() {

    promptInput.value = samplePrompt;

    errorMessage.textContent = "";

    checkPrompt();
}

// Clear everything
function clearAll() {

    promptInput.value = "";

    scoreElement.textContent = "0";

    ratingElement.textContent = "";

    progressBar.style.width = "0%";

    progressText.textContent = "0%";

    componentResults.innerHTML = "";

    suggestionList.innerHTML = "";

    errorMessage.textContent = "";

    results.hidden = true;

    emptyState.hidden = false;

    promptInput.focus();
}

// Button event listeners
checkBtn.addEventListener("click", checkPrompt);

sampleBtn.addEventListener("click", loadSamplePrompt);

clearBtn.addEventListener("click", clearAll);
