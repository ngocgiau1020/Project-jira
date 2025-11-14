---
agent: agent
---
Objective: Create a single-page HTML application (using vanilla JavaScript, HTML5, and modern CSS3) that functions as a "Task Importer and Classifier."

The application should allow a user to paste a raw list of tasks, automatically suggest a "type" (e.g., Bug, Task) for each one, and then display them in an editable list. Finally, the user can export this refined list as a JSON object.

Functional Requirements (Step-by-Step):
Step 1: Task Input

Provide a large <textarea> element at the top of the page.

The user will paste a list of tasks into this textarea. Each task is expected to be on a new line.

Add a button next to it labeled "Analyze Tasks".

Step 2: Auto-Classification and Display

When the "Analyze Tasks" button is clicked, the application must: a. Read the text from the <textarea>. b. Split the text by new lines to get an array of individual task strings. c. For each task string, perform a simple keyword analysis to automatically suggest a type.

Auto-Classification Logic:

If the string contains words like "fix", "error", "bug", "broken", "failed" -> Suggest "Bug".

If the string contains words like "add", "implement", "create", "build" -> Suggest "Feature".

If the string contains words like "improve", "enhance", "optimize", "refactor" -> Suggest "Improvement".

Otherwise, default to "Task".

Display:

Dynamically render this list of tasks below the input area.

Each task item in the list must be editable.

Step 3: Editable Task List

The list should have a modern, clean interface (e.g., using CSS Flexbox/Grid, cards, or a table-like structure).

Each task item must display:

Title: An <input type="text"> field, pre-filled with the original task string.

Type: A <select> (dropdown) menu. The options must be "Bug", "Feature", "Improvement", and "Task". The selected option should be the one auto-suggested by the logic in Step 2. The user must be able to change this.

Description: A <textarea> element, initially empty, for the user to add more details.

Step 4: Action Buttons

At the bottom of the page (or bottom of the list), provide two buttons: "Create" and "Cancel".

"Cancel" Button: When clicked, this button should clear the original <textarea> input and remove the entire dynamically generated task list, resetting the page.

"Create" Button: When clicked, the application must execute the final output logic (see Step 5).

Step 5: Final Output (JSON Export)

When the "Create" button is clicked, the script must: a. Iterate through every editable task item in the list. b. Read the current values from their respective <input>, <select>, and <textarea> fields. c. Construct a new JavaScript object.

The final output must be a single JSON object with one key, items, which contains an array of all the tasks.

JSON Structure Example:

JSON

{
  "items": [
    {
      "title": "Fix the login button error",
      "type": "Bug",
      "description": "User clicks login but nothing happens. Check console."
    },
    {
      "title": "Add dark mode toggle",
      "type": "Feature",
      "description": "Implement a new dark mode theme for the entire app."
    }
  ]
}
Action: The application should console.log() this final JSON object. (Bonus: Also display the JSON string in a <pre> tag on the page or trigger a file download as tasks.json).

Styling:

Please use modern CSS. The interface should be clean, responsive, and easy to use.

Clearly separate the input, the editable list, and the final action buttons.

All code (HTML, CSS, JS) should be in a single .html file.