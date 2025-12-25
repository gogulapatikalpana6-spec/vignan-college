document.getElementById("admissionForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Admission form submitted successfully!");
  this.reset();
});
