/* ================================================
   JAVASCRIPT FOR YOUR FORM (script.js)
   ================================================ */

/* 
   Step 1: Wait for the browser to fully load all HTML elements.
   This ensures our JavaScript only runs after everything exists in the page.
*/
document.addEventListener("DOMContentLoaded", function() {

    // Step 2: Find (or “select”) the form element from the HTML.
    // document.getElementById() looks for an element with the given ID.
    // In your HTML, your form has id="Form"
    const form = document.getElementById("Form");

    // Step 3: Also select the submit button to add visual feedback later.
    const submitButton = form.querySelector("button");

    // Step 4: Create a place (like a message box) to show confirmation text after submission.
    // We create a <p> element dynamically and insert it below the form later.
    const messageBox = document.createElement("p");

    // Add some style directly to the message text (inline CSS via JS)
    messageBox.style.color = "#1a237e"; // Dark navy color
    messageBox.style.fontWeight = "600"; // Bold text
    messageBox.style.textAlign = "center"; // Center align
    messageBox.style.marginTop = "15px"; // Adds space above it

    // Step 5: Attach an event listener that runs when the form is submitted
    form.addEventListener("submit", function(event) {

        // Stop the form from doing its default action (which is page reload)
        event.preventDefault();

        // Step 6: Add a simple visual animation to the button
        // Change the button color and text for a moment to show feedback
        submitButton.style.backgroundColor = "#4CAF50"; // Change color to green
        submitButton.textContent = "Submitted ✔"; // Change text to indicate success

        // Step 7: Show a success message on screen
        messageBox.textContent = "Form submitted successfully! Thank you for your response.";

        // Step 8: Add the message box below the form if it's not already added
        if (!form.contains(messageBox)) {
            form.appendChild(messageBox);
        }

        // Step 9: After a short delay (2 seconds), reset button and clear form fields
        setTimeout(function() {
            // Clear all form inputs
            form.reset();

            // Revert button back to normal state
            submitButton.style.backgroundColor = "#1a237e"; // Original color
            submitButton.textContent = "Submit";

            // Remove message text after a few seconds
            messageBox.textContent = "";

        }, 2000); // 2000 milliseconds = 2 seconds
    });
});
