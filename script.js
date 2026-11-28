// Get HTML elements
const jsonInput = document.getElementById("jsonInput");
const status = document.getElementById("status");
const output = document.getElementById("output");

const validateBtn = document.getElementById("validateBtn");
const formatBtn = document.getElementById("formatBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");
const fileInput = document.getElementById("fileInput");


// Display status message
function setStatus(message, color) {
    status.textContent = message;
    status.style.color = color;
}


// Reset statistics
function resetStats() {
    document.getElementById("keyCount").textContent = 0;
    document.getElementById("objectCount").textContent = 0;
    document.getElementById("arrayCount").textContent = 0;
    document.getElementById("valueCount").textContent = 0;
}


// Calculate JSON statistics
function calculateStats(data) {
    let keys = 0;
    let objects = 0;
    let arrays = 0;
    let values = 0;

    function analyze(item) {
        if (Array.isArray(item)) {
            arrays++;

            item.forEach(element => {
                analyze(element);
            });

        } else if (item !== null && typeof item === "object") {
            objects++;

            Object.entries(item).forEach(([key, value]) => {
                keys++;
                analyze(value);
            });

        } else {
            values++;
        }
    }

    analyze(data);

    document.getElementById("keyCount").textContent = keys;
    document.getElementById("objectCount").textContent = objects;
    document.getElementById("arrayCount").textContent = arrays;
    document.getElementById("valueCount").textContent = values;
}


// Find approximate error location
function findErrorLocation(input, error) {

    // Check if browser provides error position
    const match = error.message.match(/position\s+(\d+)/i);

    if (match) {
        const position = Number(match[1]);

        const line = input
            .substring(0, position)
            .split("\n").length;

        return `Approximate error location: Line ${line}`;
    }

    // Check for possible trailing comma
    const lines = input.split("\n");

    for (let i = 0; i < lines.length; i++) {
        if (/,\s*[}\]]/.test(lines[i])) {
            return `Possible trailing comma near Line ${i + 1}`;
        }
    }

    return "Exact error location unavailable. Please check your JSON syntax.";
}


// Display error
function showError(input, error) {
    setStatus("✗ Invalid JSON!", "#f85149");

    output.textContent =
        error.message + "\n\n" +
        findErrorLocation(input, error);

    resetStats();
}


// Validate JSON
function validateJSON() {
    const input = jsonInput.value.trim();

    if (!input) {
        setStatus("Please enter some JSON data.", "#f0ad4e");

        output.textContent = "No input provided.";

        resetStats();
        return;
    }

    try {
        const parsed = JSON.parse(input);

        setStatus(
            "✓ Valid JSON! No syntax errors found.",
            "#3fb950"
        );

        output.textContent = "Your JSON is healthy!";

        calculateStats(parsed);

    } catch (error) {
        showError(input, error);
    }
}


// Format JSON
function formatJSON() {
    const input = jsonInput.value.trim();

    if (!input) {
        setStatus("Please enter some JSON data.", "#f0ad4e");
        return;
    }

    try {
        const parsed = JSON.parse(input);

        const formatted = JSON.stringify(parsed, null, 4);

        jsonInput.value = formatted;

        setStatus(
            "✓ JSON formatted successfully!",
            "#3fb950"
        );

        output.textContent = formatted;

        calculateStats(parsed);

    } catch (error) {
        showError(input, error);
    }
}


// Copy JSON
async function copyJSON() {
    const input = jsonInput.value.trim();

    if (!input) {
        setStatus("Nothing to copy!", "#f0ad4e");
        return;
    }

    try {
        const parsed = JSON.parse(input);

        const formatted = JSON.stringify(parsed, null, 4);

        await navigator.clipboard.writeText(formatted);

        setStatus(
            "✓ JSON copied successfully!",
            "#3fb950"
        );

    } catch (error) {
        setStatus(
            "✗ Unable to copy JSON. Check browser permissions or JSON syntax.",
            "#f85149"
        );
    }
}


// Download JSON
function downloadJSON() {
    const input = jsonInput.value.trim();

    if (!input) {
        setStatus("Nothing to download!", "#f0ad4e");
        return;
    }

    try {
        const parsed = JSON.parse(input);

        const formatted = JSON.stringify(parsed, null, 4);

        const blob = new Blob(
            [formatted],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "formatted.json";

        document.body.appendChild(link);

        link.click();

        link.remove();

        URL.revokeObjectURL(url);

        setStatus(
            "✓ JSON downloaded successfully!",
            "#3fb950"
        );

    } catch (error) {
        setStatus(
            "✗ Invalid JSON cannot be downloaded!",
            "#f85149"
        );
    }
}


// Clear everything
function clearJSON() {
    jsonInput.value = "";

    setStatus(
        "Waiting for JSON input...",
        "#8b949e"
    );

    output.textContent = "Your results will appear here.";

    fileInput.value = "";

    resetStats();
}


// Upload JSON file
fileInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) {
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {

        jsonInput.value = event.target.result;

        validateJSON();

    };

    reader.onerror = function () {

        setStatus(
            "Unable to read the selected file.",
            "#f85149"
        );

    };

    reader.readAsText(file);

});


// Button event listeners
validateBtn.addEventListener("click", validateJSON);

formatBtn.addEventListener("click", formatJSON);

clearBtn.addEventListener("click", clearJSON);

copyBtn.addEventListener("click", copyJSON);

downloadBtn.addEventListener("click", downloadJSON);