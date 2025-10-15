// Step 1: Verify JavaScript integration
console.log("Hello World!");

// Step 2: Show alert when resume is downloaded
const downloadButton = document.querySelector('a[href="2025 Resume.docx"]');
let hasDownloadedResume = false;

// Step 3: Define variables for user data
const name = "Logan Copelan";

// Step 4: Function to show personalized greeting
function showGreeting(userName) {
    return "Hello, my name is " + userName + "! Welcome to my portfolio!";
}

// Bonus: Dynamic greeting based on time of day
function getTimeBasedGreeting(userName) {
    const currentHour = new Date().getHours();
    let timeGreeting;

    if (currentHour < 12) {
        timeGreeting = "Good Morning";
    } else if (currentHour < 18) {
        timeGreeting = "Good Afternoon";
    } else {
        timeGreeting = "Good Evening";
    }

    return `${timeGreeting}, my name is ${userName}! Welcome to my portfolio!`;
}

// Display greeting when page loads
window.onload = function() {
    const greetingDiv = document.getElementById("greeting");
    greetingDiv.textContent = getTimeBasedGreeting(name);

    // Step 5: Date calculation for a project deadline
    const projectDeadline = new Date("2025-11-15"); // Example future date
    const daysLeft = daysUntilDeadline(projectDeadline);
    console.log(`Days remaining until project deadline: ${daysLeft}`);
};

// Step 5 (continued): Function to calculate days until a specific deadline
function daysUntilDeadline(deadlineDate) {
    const today = new Date();
    const difference = deadlineDate.getTime() - today.getTime();
    const daysRemaining = Math.ceil(difference / (1000 * 3600 * 24));
    return daysRemaining;
}

// Step 2 (Bonus): Add alert with 2-second delay
downloadButton.addEventListener("click", function() {
    if (!hasDownloadedResume) {
        hasDownloadedResume = true;
        setTimeout(() => {
            alert("Your resume is downloaded successfully!");
        }, 2000);
    }
});
