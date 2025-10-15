console.log("Hello World!");

const downloadButton = document.querySelector('a[href="2025 Resume.docx"]');
let hasDownloadedResume = false;

const name = "Logan Copelan";

function showGreeting(userName) {
    return "Hello, my name is " + userName + "! Welcome to my portfolio!";
}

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

window.onload = function() {
    const greetingDiv = document.getElementById("greeting");
    greetingDiv.textContent = getTimeBasedGreeting(name);

    const projectDeadline = new Date("2025-11-15"); 
    const daysLeft = daysUntilDeadline(projectDeadline);
    console.log(`Days remaining until project deadline: ${daysLeft}`);
};

function daysUntilDeadline(deadlineDate) {
    const today = new Date();
    const difference = deadlineDate.getTime() - today.getTime();
    const daysRemaining = Math.ceil(difference / (1000 * 3600 * 24));
    return daysRemaining;
}

downloadButton.addEventListener("click", function() {
    if (!hasDownloadedResume) {
        hasDownloadedResume = true;
        setTimeout(() => {
            alert("Your resume is downloaded successfully!");
        }, 2000);
    }
});
