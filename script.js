 document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btn");
  const nameInput = document.getElementById("name");
  const ageInput = document.getElementById("age");
  const schoolIdInput = document.getElementById("schoolId");
  const result = document.getElementById("result");

  btn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const age = ageInput.value.trim();
    const schoolId = schoolIdInput.value.trim();

    if (name && age && schoolId) {
      result.textContent = `Hello, ${name}! You are ${age} years old. Your School ID is ${schoolId}.`;
    } else {
      result.textContent = "⚠️ Please fill out all fields.";
    }
  });
});
