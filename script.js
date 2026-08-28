// Getting the form element
const reservationForm = document.getElementById('reservationForm');

// Action when form is submitted
reservationForm.addEventListener('submit', function(event) {
    // Prevent the form from submitting when empty
    event.preventDefault();
    
    // Get all input values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const guests = document.getElementById('guests').value;
    
    // Checking if all fields are filled
    if (name === '' || email === '' || date === '' || time === '' || guests === '') {
        alert('Please fill in all fields');
        return;
    }
    
    // Check if email is valid
    if (!email.includes('@') || !email.includes('.')) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Create a message with the reservation details
    const message = 'Thank you ' + name + '! Your reservation for ' + guests + ' people on ' + date + ' at ' + time + ' has been received. We will send a confirmation email to ' + email + '.';
    
    // Show the reservation confirmation
    alert(message);
    
    // Resetting the form
    reservationForm.reset();
});