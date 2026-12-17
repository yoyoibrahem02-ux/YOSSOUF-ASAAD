# Task Dashboard (Assignment 4)

A dynamic task dashboard built with vanilla JavaScript, ES modules, classes, async/await, JSON parsing/stringifying, and DOM manipulation in the browser.

## File Organization

- `index.html`: Contains the main page elements (`Task Dashboard` heading, `loadTasksBtn`, `statusMessage`, and `taskList`) and loads `main.js` as a module without inline event handlers.
- `styles.css`: Basic styling for the dashboard layout, buttons, and `.completed` tasks (such as line-through styling).
- `taskManager.js`: Defines `Task` (with `id` set as non-writable/non-configurable via `Object.defineProperty` and a `toggle()` method returning a new `Task`) and `TaskManager` (which updates `tasks` immutably via `setTasks`, `addTask`, `removeTask`, and `toggleTask`).
- `api.js`: Simulates fetching raw tasks asynchronously with `fetchTasks()` using a `Promise` and `setTimeout` (1500ms).
- `main.js`: Handles the `loadTasksBtn` click with `async/await` and `try/catch`, converts raw data with `JSON.stringify` and `JSON.parse`, creates `Task` instances, updates `TaskManager`, and renders/updates the DOM with `createElement`, `appendChild`, and event listeners.

## Challenges Faced

- Making sure `Task` and `TaskManager` never mutate the original state or arrays directly, especially when toggling or deleting tasks.
- Passing the raw data through `JSON.stringify` and `JSON.parse` before creating `Task` instances so the class methods and read-only `id` work properly after loading.
- Re-rendering the list cleanly after `Toggle` and `Delete` clicks using event listeners and DOM methods instead of inline handlers.