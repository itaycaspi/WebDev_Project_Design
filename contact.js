// Find the contact form
const form = document.getElementById("ContactForm");

// Listen for submitting the form
form.addEventListener("submit", function(event) {

    //Get information enetered by the user
    const firstName = document.getElementById("first name").value;
    const lastName = document.getElementById("last name").value;
    const email = document.getElementById("email").value;
    const phoneNumber = document.getElementById("phone number").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    //check if feilds are empty
    if (!firstName || !lastName || !email || !phoneNumber || !subject || !message) {
        alert("Please complete all fields.");

        // Prevent form submission
        event.preventDefault(); 

    }
    // Check if the email is valid
    else if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address.");

        // Prevent form submission
        event.preventDefault(); 
    }

    else {
        alert("Your message has been submitted! Thank you for contacting us.");
    }


});