let students = [];
let currentSort = "name";
let currentFilter = "all";

function capitalizeFirstLetter(str) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function validateStudentName(name) {
  if (!name.trim()) {
    return "Student name should not be empty";
  }

  // Check if name already exists (case-insensitive)
  const nameExists = students.some(
    (student) => student.name.toLowerCase() === name.toLowerCase()
  );

  if (nameExists) {
    return "Student name should not be repeated in table";
  }

  return null;
}

function validateStudentGrade(grade) {
  const numGrade = parseFloat(grade);

  if (isNaN(numGrade)) {
    return "Student grade must be a valid number";
  }

  if (numGrade < 0 || numGrade > 100) {
    return "Student grade should be between 0-100";
  }

  return null;
}

function showError(elementId, message) {
  const errorElement = document.getElementById(elementId);
  errorElement.textContent = message;
  errorElement.classList.remove("hidden");
}

function hideError(elementId) {
  const errorElement = document.getElementById(elementId);
  errorElement.classList.add("hidden");
}

function addStudent() {
  const nameInput = document.getElementById("studentName");
  const gradeInput = document.getElementById("studentGrade");
  const name = nameInput.value.trim();
  const grade = gradeInput.value.trim();

  // Hide previous errors
  hideError("nameError");
  hideError("gradeError");

  let hasError = false;

  // Validate name
  const nameError = validateStudentName(name);
  if (nameError) {
    showError("nameError", nameError);
    hasError = true;
  }

  // Validate grade
  const gradeError = validateStudentGrade(grade);
  if (gradeError) {
    showError("gradeError", gradeError);
    hasError = true;
  }

  // If there are errors, don't add the student
  if (hasError) {
    return;
  }

  // Add student with capitalized first letter
  const student = {
    name: capitalizeFirstLetter(name),
    grade: parseFloat(grade),
    id: Date.now(), // Simple unique ID
  };

  students.push(student);

  // Clear inputs
  nameInput.value = "";
  gradeInput.value = "";

  // Refresh display
  displayStudents();
}

function deleteStudent(id) {
  students = students.filter((student) => student.id !== id);
  displayStudents();
}

function getStudentRowClass(grade) {
  if (grade < 60) {
    return "failed";
  } else if (grade >= 90) {
    return "success";
  } else {
    return "passing";
  }
}

function sortStudents() {
  const sortSelect = document.getElementById("sortSelect");
  currentSort = sortSelect.value;
  displayStudents();
}

function filterStudents() {
  const filterSelect = document.getElementById("filterSelect");
  currentFilter = filterSelect.value;
  displayStudents();
}

function displayStudents() {
  const tableElement = document.getElementById("studentTable");

  // Create a copy of students array for manipulation
  let displayedStudents = [...students];

  // Apply sorting
  if (currentSort === "name") {
    displayedStudents.sort((a, b) => a.name.localeCompare(b.name));
  } else if (currentSort === "grade") {
    displayedStudents.sort((a, b) => b.grade - a.grade); // Descending order
  }

  // Apply filtering
  if (currentFilter === "failed") {
    displayedStudents = displayedStudents.filter(
      (student) => student.grade < 60
    );
  } else if (currentFilter === "success") {
    displayedStudents = displayedStudents.filter(
      (student) => student.grade >= 60
    );
  }

  // Generate HTML
  if (displayedStudents.length === 0) {
    tableElement.innerHTML =
      '<p style="text-align: center; color: #666;">No students to display</p>';
    return;
  }

  let html = "";
  displayedStudents.forEach((student) => {
    const rowClass = getStudentRowClass(student.grade);
    html += `
            <div class="student-row ${rowClass}">
                <div class="student-name">${student.name}</div>
                <div class="student-grade">${student.grade}</div>
                <button class="delete-btn" onclick="deleteStudent(${student.id})">🗑</button>
            </div>
        `;
  });

  tableElement.innerHTML = html;
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Allow Enter key to add student
  document
    .getElementById("studentName")
    .addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        addStudent();
      }
    });

  document
    .getElementById("studentGrade")
    .addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        addStudent();
      }
    });

  // Initialize with some sample data
  students = [
    { name: "Eman", grade: 0, id: 1 },
    { name: "Ahmed", grade: 90, id: 2 },
    { name: "Mona", grade: 50, id: 3 },
  ];

  // Initial display
  displayStudents();
});
