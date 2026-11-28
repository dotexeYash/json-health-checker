# JSON Health Checker

[![Live Demo](https://img.shields.io/badge/🚀_LIVE_DEMO-Visit_Website-2f81f7?style=for-the-badge)](https://dotexeyash.github.io/json-health-checker/)

A lightweight, browser-based JSON validator and formatter built using HTML, CSS and JavaScript.

Validate JSON, detect syntax errors, format data and inspect JSON statistics — all directly in your browser.

## Features

- JSON syntax validation
- Approximate error location detection
- JSON formatting and beautification
- Upload JSON files
- Copy formatted JSON to clipboard
- Download formatted JSON files
- JSON statistics:
  - Total keys
  - Total objects
  - Total arrays
  - Total values
- Dark-themed responsive interface

## Tech Stack

- HTML5
- CSS3
- JavaScript

## Project Structure

```text
json-health-checker/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run

1. Clone the repository:

```bash
git clone https://github.com/dotexeYash/json-health-checker.git
```

2. Open the project folder.
3. Open `index.html` in your browser.

No installation, backend or external API required.

## How It Works

The application uses JavaScript's built-in JSON.parse() method to validate JSON data and JSON.stringify() to format it.

It recursively analyzes JSON structures to calculate statistics.

All processing happens locally in your browser.

## Future Improvements

- Advanced error detection
- JSON syntax highlighting
- Drag-and-drop file upload
- Light and dark themes
- Advanced JSON inspection

## License

MIT License
