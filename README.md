# University Course Management System

A simple JavaScript grading and analytics system built for the Web Programming course. It simulates fetching student records asynchronously and runs basic reports on their grades.

## How the files are organized

I split the project into four separate ES modules to keep the logic clean:

- **`models.js`** – Holds the `Student` class. Each student gets an `id`, `name`, and an array of `courses`, plus methods to add new courses and calculate their average.
- **`database.js`** – Acts as a mock backend. It uses `setTimeout` (2 seconds) to simulate a slow server response before passing the raw student array to a callback.
- **`analytics.js`** – Contains the calculation helpers: getting the class average for a specific course, finding the top student with `.reduce()`, and filtering students using a custom callback.
- **`main.js`** – The main script that imports everything, runs the async fetch, converts raw objects into `Student` instances, tests `id` immutability, and logs the final report.

## Challenges I faced

- **Locking the `id` property:** At first, I just assigned `this.id = id` inside the constructor, which meant it could still be overwritten. Switching to `Object.defineProperty()` with `writable: false` and `configurable: false` fixed it, though in Node's strict mode trying to reassign `students[0].id = 999` throws a `TypeError`, so I had to wrap that test in a `try/catch` block to let the rest of the script finish printing.
- **Working with async callbacks:** Since `fetchStudents` takes 2 seconds to return data, running the analytics outside the callback initially caused undefined errors. Moving the instantiation and report logic inside the callback solved the timing issue.
- **ES Module imports in Node:** Getting `import`/`export` to work locally required making sure `"type": "module"` was set in `package.json` and remembering to include the `.js` extension on relative imports.

## Running the project

```bash
node main.js