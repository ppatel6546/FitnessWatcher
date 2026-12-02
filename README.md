
# FitnessWatcher

FitnessWatcher is a personal fitness tracker website built using HTML, CSS, and JavaScript.

## Sprint 1 Goal

Allow users to add, save, and view workout records.

## Features

- Add workouts with an exercise name
- Record sets, reps, weight, and date
- Save workout records using localStorage
- Display saved workouts in Workout History
- Keep workouts saved after refreshing the page
- Validate required fields and numeric inputs

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser localStorage

## How to Run

1. Download or clone this GitHub repository.
2. Open the FitnessWatcher folder.
3. Double-click index.html to open it in Chrome.
4. Fill out the Add Workout form.
5. Click Save Workout.
6. View your saved workout in Workout History.

## Sprint 1 Testing

All five manual functionality tests passed:

1. Save a workout
2. Refresh the page and retain saved workouts
3. Add a second workout
4. Reject invalid sets (0)
5. Reject a missing exercise name

## Future Improvements

- Edit and delete workouts
- Search and sort workout records
- Display workout progress summaries
- Add a dashboard with workout statistics

## Sprint 2 Updates

Sprint 2 focused on improving FitnessWatcher by allowing users to edit and delete saved workouts.

### New Features
- Edit an existing workout without creating a duplicate.
- Delete a saved workout with a confirmation message.
- Cancel a deletion to keep the workout.
- Save workout changes using localStorage.
- Validate workout information before saving.

### SOLID Principles
- Single Responsibility Principle (SRP): Separate functions handle workout storage, validation, and workout operations.
- Dependency Inversion Principle (DIP): Workout storage functions accept a storage dependency instead of requiring direct access to localStorage.

### Automated Testing
FitnessWatcher uses Vitest for automated testing.

To run the tests:

1. Install Node.js.
2. Open a terminal in the FitnessWatcher project folder.
3. Run `npm.cmd install`.
4. Run `npx.cmd vitest run`.

All 11 automated tests passed during Sprint 2.

### Git Workflow
Sprint 2 used separate feature branches:
- `feature/edit-workout`
- `feature/delete-workout`

Both branches were reviewed through GitHub pull requests and merged into `main`.

## Sprint 3 - Final Improvements

During Sprint 3, I focused on polishing FitnessWatcher
and making sure all existing features worked correctly.

### Improvements
- Improved the Workout History layout.
- Made exercise names and workout details easier to read.
- Aligned the Edit and Delete buttons.
- Improved button colors and spacing.

### Final Testing
- Verified adding, editing, and deleting workouts.
- Verified deletion confirmation and cancellation.
- Verified custom exercise selection.
- Verified input validation.
- Verified that saved changes remain after refreshing.
- All 11 automated tests passed using Vitest.

### Final Project Status
FitnessWatcher is complete and functional.
