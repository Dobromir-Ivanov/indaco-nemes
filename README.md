# Indaco Nemes

## Project Description

**Indaco Nemes** is a specialized software tool (script/extension) designed to automate processes within **Adobe InDesign**. The project is used for automated building, formatting, and pagination of InDesign documents using structured data provided via JSON files (e.g., from external systems or servers).

This approach significantly simplifies the process of creating catalogs, magazines, brochures, and other print or digital materials by removing the need for manual data entry and formatting of large amounts of information.

## Technologies

The project is implemented using modern web technologies adapted for the Adobe InDesign environment:
- **TypeScript / JavaScript** - The primary programming language. The code is written in TypeScript and compiled to JavaScript (ExtendScript) to be compatible with InDesign.
- **ExtendScript** (`.jsxinc`) - The specific file extension for Adobe scripts.
- **Mocha & Chai** - Tools used for writing and executing unit tests (located in the `UNIT_TESTING` folder).

## Project Structure

- `app/` - The main folder containing the application logic.
  - `main.ts` / `main.js` - The entry points of the application.
  - `vendor/` - External libraries and core modules (`Jind` for UI and HTTP requests).
  - `views/` - Logic related to various views and the user interface within the InDesign panel.
  - `navigation/`, `services/`, `modules/` - Architecture modules for navigation and business logic.
  - `i18n/` - Internationalization module (message localization, e.g., Italian/English).
- `bootstrap.jsxinc` - The main startup file loaded directly into Adobe InDesign, which bundles all necessary dependencies.
- `package.json` - Configuration file for Node.js and npm packages (mostly for testing).
- `test-file.ts` - A test/helper file demonstrating how JSON files are read (by default from `C:\NEMES-JSON-FILES`) and passed to the `PaginationEngine`.

## How to Use

1. **Environment Setup:**
   - Ensure you have **Adobe InDesign** installed.
   - (Optional) For development and compiling TypeScript code, run `npm install` in the root directory.

2. **Running the Script in InDesign:**
   - Open Adobe InDesign.
   - Open the **Scripts** panel (`Window` -> `Utilities` -> `Scripts`).
   - Right-click on the `User` folder and select `Reveal in Explorer` (or `Reveal in Finder` on Mac).
   - Copy or create a shortcut to this project's folder inside the opened scripts directory.
   - In the InDesign `Scripts` panel, double-click the `bootstrap.jsxinc` file to launch the Indaco Nemes tool.

3. **Working with Data:**
   - For automated pagination, the script expects JSON data files, which by default (according to the test files) are looked for in a specific directory (e.g., `C:\NEMES-JSON-FILES`).
   - After loading the data, the internal `PaginationEngine` processes the information and automatically generates the content in the active InDesign document.

## Notes
This project is part of a larger ecosystem (including the Nemes Server) aimed at fully automating prepress and publishing workflows.
