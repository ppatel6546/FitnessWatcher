console.log("FitnessWatcher JavaScript is working!");

const workoutForm = document.getElementById("workoutForm");
const exerciseDropdown = document.getElementById("exercise");
const customExercise = document.getElementById("customExercise");
let editingWorkoutIndex = null;

const workoutStorage = {
    getAll: function() {
        return JSON.parse(localStorage.getItem("workouts")) || [];
    },

    saveAll: function(workouts) {
        localStorage.setItem("workouts", JSON.stringify(workouts));
    }
};

function getWorkouts(storage = workoutStorage) {
    return storage.getAll();
}

function saveWorkouts(workouts, storage = workoutStorage) {
    storage.saveAll(workouts);
}

exerciseDropdown.addEventListener("change", function () {
    if (exerciseDropdown.value === "Other") {
        customExercise.style.display = "block";
        customExercise.required = true;
    } else {
        customExercise.style.display = "none";
        customExercise.required = false;
        customExercise.value = "";
    }
});

workoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const exercise = exerciseDropdown.value === "Other"
        ? customExercise.value.trim()
        : exerciseDropdown.value;

    const sets = Number(document.getElementById("sets").value);
    const reps = Number(document.getElementById("reps").value);
    const weight = Number(document.getElementById("weight").value);
    const date = document.getElementById("date").value;

    const workout = {
        exercise: exercise,
        sets: sets,
        reps: reps,
        weight: weight,
        date: date
    };

    if (!validateWorkout(workout)) {
        alert("Please enter valid workout information.");
        return;
    }

    const workouts = getWorkouts();

    let updatedWorkouts;

    if (editingWorkoutIndex !== null) {
        try {
        updatedWorkouts = updateWorkout(
            workouts,
            editingWorkoutIndex,
            workout
        );

        alert("Workout updated successfully!");
        } catch (error) {
        alert(error.message);
        return;
    }

    } else {    
    updatedWorkouts = [...workouts, workout];
    alert("Workout saved successfully!");

    }

    saveWorkouts(updatedWorkouts);


editingWorkoutIndex = null;


    displayWorkouts();

    workoutForm.reset();
    customExercise.style.display = "none";
    customExercise.required = false;
});

function editWorkout(index) {
    const workouts = getWorkouts();
    const workout = workouts[index];

    if (!workout) {
        alert("Workout not found.");
        return;
    }

    editingWorkoutIndex = index;

    const exerciseSelect = document.getElementById("exercise");
    const customExercise = document.getElementById("customExercise");

    const exerciseExists = Array.from(exerciseSelect.options).some(function(option) {
        return option.value === workout.exercise;
    });

    if (exerciseExists) {
        exerciseSelect.value = workout.exercise;
        customExercise.value = "";
    } else {
        exerciseSelect.value = "Other";
        customExercise.value = workout.exercise;
    }

    exerciseSelect.dispatchEvent(new Event("change"));

    document.getElementById("sets").value = workout.sets;
    document.getElementById("reps").value = workout.reps;
    document.getElementById("weight").value = workout.weight;
    document.getElementById("date").value = workout.date;

    document.getElementById("workoutForm").scrollIntoView({
        behavior: "smooth"
    });
}

function displayWorkouts() {
    const workoutList = document.getElementById("workoutList");
    const emptyMessage = document.getElementById("emptyMessage");

    const workouts = getWorkouts();

    workoutList.innerHTML = "";

    if (workouts.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";

        workouts.forEach(function(workout, index) {
            const listItem = document.createElement("li");
            listItem.className = "workout-card";

            // Display the exercise name
            const exerciseName = document.createElement("h3");
            exerciseName.className = "workout-name";
            exerciseName.textContent = workout.exercise;

            // Display workout information
            const workoutText = document.createElement("p");
            workoutText.className = "workout-details";

            workoutText.textContent =
                "Sets: " + workout.sets +
                " | Reps: " + workout.reps +
                " | Weight: " + workout.weight + " lbs";

            // Display the workout date
            const workoutDate = document.createElement("p");
            workoutDate.className = "workout-date";
            workoutDate.textContent = "Date: " + workout.date;

            // Keep both buttons together
            const buttonContainer = document.createElement("div");
            buttonContainer.className = "workout-actions";

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.type = "button";
            editButton.className = "edit-button";

            editButton.addEventListener("click", function() {
                editWorkout(index);
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.type = "button";
            deleteButton.className = "delete-button";

            deleteButton.addEventListener("click", function() {
                const confirmed = confirm(
                    "Are you sure you want to delete this workout?"
                );

                if (!confirmed) {
                    return;
                }

                const workouts = getWorkouts();
                const updatedWorkouts = deleteWorkout(workouts, index);

                saveWorkouts(updatedWorkouts);
                editingWorkoutIndex = null;
                displayWorkouts();

                alert("Workout deleted successfully!");
            });

            // Add both buttons to the same container
            buttonContainer.appendChild(editButton);
            buttonContainer.appendChild(deleteButton);

            // Add the workout information to the card
            listItem.appendChild(exerciseName);
            listItem.appendChild(workoutText);
            listItem.appendChild(workoutDate);
            listItem.appendChild(buttonContainer);

            workoutList.appendChild(listItem);
        });
    }
}

displayWorkouts();
