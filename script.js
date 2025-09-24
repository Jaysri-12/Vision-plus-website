// script.js

document.getElementById("appointmentForm").addEventListener("submit", function(e) {
  e.preventDefault(); // prevent reload

  // Collect form data
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const date = document.getElementById("date").value;
  const message = document.getElementById("message").value;

  // Simple validation
  if (name && email && date) {
    const templateParams = {
      to_name: name,
      to_email: email,
      appointment_date: date,
      message: message
    };

    // Send email via EmailJS
    emailjs.send("service_9xziab7", "template_4yio1h6", templateParams)
      .then(function(response) {
        document.getElementById("form-message").innerText =
          `✅ Thank you ${name}! Your appointment for ${date} has been booked. A confirmation email has been sent to ${email}.`;
        document.getElementById("appointmentForm").reset();
      }, function(error) {
        document.getElementById("form-message").innerText =
          "❌ Oops! Something went wrong: " + error.text;
      });

  } else {
    document.getElementById("form-message").innerText =
      "⚠️ Please fill out all required fields.";
  }
});
