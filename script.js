// Selecting HTML elements
const form = document.getElementById("portfolio-form");
const steps = document.querySelectorAll(".form-step");
const sidebarLinks = document.querySelectorAll(".sidebar-link");

const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const finishBtn = document.getElementById("finish-btn");

const progressBar = document.getElementById("progress-bar");
const stepCount = document.getElementById("step-count");
const stepDescription = document.getElementById("step-description");

// Current step
let currentStep = 0;

// Step descriptions
const descriptions = [
  "Let's start with the basics about you.",
  "Introduce yourself to the world.",
  "Highlight your skills and strengths.",
  "Showcase the projects you're proud of.",
  "Share your academic background.",
  "Add links to your professional profiles.",
];

// Get all form fields
const fields = form.querySelectorAll("input, textarea");

// Display a particular step
function showStep(step) {
  steps.forEach((item, index) => {
    item.classList.toggle("active", index === step);
  });

  sidebarLinks.forEach((link, index) => {
    link.classList.toggle("active", index === step);
  });

  currentStep = step;

  // Update progress
  const progress = ((step + 1) / steps.length) * 100;

  progressBar.style.width = `${progress}%`;

  stepCount.textContent = `Step ${step + 1} of ${steps.length}`;

  stepDescription.textContent = descriptions[step];

  // Update navigation buttons
  prevBtn.disabled = step === 0;

  nextBtn.hidden = step === steps.length - 1;
  finishBtn.hidden = step !== steps.length - 1;
}

// Save form information
function saveData() {
  const portfolioData = {};

  fields.forEach((field) => {
    portfolioData[field.id] = field.value;
  });

  localStorage.setItem("folioFlowData", JSON.stringify(portfolioData));
}

// Restore previously saved information
function loadData() {
  const savedData = localStorage.getItem("folioFlowData");

  if (!savedData) return;

  const portfolioData = JSON.parse(savedData);

  fields.forEach((field) => {
    if (portfolioData[field.id] !== undefined) {
      field.value = portfolioData[field.id];
    }
  });
}

// Validate current step
function validateStep() {
  const currentFields = steps[currentStep].querySelectorAll(
    "input[required], textarea[required]",
  );

  for (const field of currentFields) {
    if (!field.checkValidity()) {
      field.reportValidity();
      return false;
    }
  }

  return true;
}

// Next button
nextBtn.addEventListener("click", () => {
  if (!validateStep()) return;

  saveData();

  if (currentStep < steps.length - 1) {
    showStep(currentStep + 1);
  }
});

// Previous button
prevBtn.addEventListener("click", () => {
  if (currentStep > 0) {
    saveData();
    showStep(currentStep - 1);
  }
});

// Sidebar navigation
sidebarLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    saveData();

    const selectedStep = Number(link.dataset.step);

    showStep(selectedStep);
  });
});

// Save automatically when user types
fields.forEach((field) => {
  field.addEventListener("input", saveData);
});

// Finish button
// Finish button
finishBtn.addEventListener("click", (event) => {
  event.preventDefault();

  if (!validateStep()) return;

  saveData();

  alert("Your portfolio information has been saved successfully!");
});
// Load saved data and display first step
loadData();
showStep(0);
