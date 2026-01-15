console.log("=== Student Console App Started ===");

// Global storage for student records
let records = [];
let schoolTitle = "";

// ------------------------------------
// Start-up setup
// ------------------------------------
function startSystem() {
  alert("Student Console App: Initializing...");
  schoolTitle = prompt("Enter the name of your institution");

  if (!schoolTitle || schoolTitle.trim() === "") {
    alert("No name entered, defaulting to 'Community College'");
    schoolTitle = "Community College";
  }

  alert(`System initialized for: ${schoolTitle}`);
}

// ------------------------------------
// Utility: Calculate Grade
// ------------------------------------
function gradeCalc(mark) {
  if (mark >= 70) return "A";
  if (mark >= 60) return "B";
  if (mark >= 50) return "C";
  if (mark >= 40) return "D";
  return "F";
}

// ------------------------------------
// Register a new student
// ------------------------------------
function addStudent() {
  let fullName = prompt("Student Name:");
  if (!fullName || fullName.trim() === "") {
    alert("Invalid name entry.");
    return;
  }

  let ageInput = Number(prompt("Student Age:"));
  if (isNaN(ageInput) || ageInput <= 0) {
    alert("Invalid age provided.");
    return;
  }

  let gradeLevel = prompt("Enter Class/Level:");
  let mark = Number(prompt("Enter Student Score (0–100):"));

  if (isNaN(mark) || mark < 0 || mark > 100) {
    alert("Score must be between 0 and 100.");
    return;
  }

  const status = mark >= 50 ? "Pass" : "Fail";
  const rating = gradeCalc(mark);

  // Object stored with slightly varied keys
  const info = {
    studentName: fullName,
    studentAge: ageInput,
    studentClass: gradeLevel,
    studentScore: mark,
    studentGrade: rating,
    studentStatus: status,
  };

  records.push(info);
  alert(`${fullName} successfully recorded!`);
}

// ------------------------------------
// Display all student records
// ------------------------------------
function displayRecords() {
  if (records.length === 0) {
    console.log("No student records available.");
    return;
  }

  console.log(`\n--- ${schoolTitle}: Registered Students ---`);
  console.table(records);
}

// ------------------------------------
// Find student by name
// ------------------------------------
function lookupStudent() {
  if (records.length === 0) {
    alert("No records to search.");
    return;
  }

  const query = prompt("Enter the student's name to look up:");
  if (!query) {
    alert("Invalid input!");
    return;
  }

  const result = records.find(
    (st) => st.studentName.toLowerCase() === query.toLowerCase()
  );

  if (result) {
    console.log("Student Record Found:");
    console.table([result]);
  } else {
    alert(`${query} was not found in the system.`);
  }
}

// ------------------------------------
// Main menu
// ------------------------------------
function menu() {
  let input = prompt(
    `==== ${schoolTitle} Menu ====\n` +
      "1. Add Student\n" +
      "2. View Students\n" +
      "3. Search Student\n" +
      "4. Close\n\n" +
      "Enter a number (1-4):"
  );

  switch (input) {
    case "1":
      addStudent();
      break;
    case "2":
      displayRecords();
      break;
    case "3":
      lookupStudent();
      break;
    case "4":
      alert(`Session closed for ${schoolTitle}.`);
      break;
    default:
      alert("Invalid input. Try again.");
  }
}

// ------------------------------------
// Boot sequence
// ------------------------------------
startSystem();
menu();
