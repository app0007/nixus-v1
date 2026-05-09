// Wait for the button to exist
const initButton = document.getElementById('init-btn');

initButton.addEventListener('click', () => {
    // Change background to a deep dark grey/black
    document.body.style.backgroundColor = '#0a0a0a';
    
    // Show the notification
    alert('NIXUS V1: Executor Initialized. Systems Ready.');
    
    // Log to console for debugging
    console.log("Nixus System: Online");
    
    // Make the button look "Active"
    initButton.innerText = "SYSTEM ACTIVE";
    initButton.style.boxShadow = "0 0 20px #0f0";
});