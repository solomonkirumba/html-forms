document.addEventListener("DOMContentLoaded", () => {
  // Select DOM elements
  const form = document.getElementById("create-task-form");
  const input = document.getElementById("new-task-description");
  const taskList = document.getElementById("tasks");

  // Handle form submission
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevent page refresh

    // Get user input
    const taskText = input.value;

    // Create new list item
    const li = document.createElement("li");
    li.textContent = taskText;

    // Append task to the list
    taskList.appendChild(li);

    // Clear input field
    input.value = "";
  });
});
