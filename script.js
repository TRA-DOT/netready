// I added this code to simulate basic networking commands.
const command = document.getElementById("command");
const runButton = document.getElementById("run-command");
const clearButton = document.getElementById("clear-command");
const output = document.getElementById("terminal-output");
if (runButton && command && output) {
    runButton.addEventListener("click", function() {
        if (command.value === "ping") {
            output.textContent = "C:\\NetReady> ping 192.168.1.1\n\nPinging 192.168.1.1 with 32 bytes of data:\nReply from 192.168.1.1: bytes=32 time=1ms TTL=64\nReply from 192.168.1.1: bytes=32 time=2ms TTL=64\nReply from 192.168.1.1: bytes=32 time=1ms TTL=64\nReply from 192.168.1.1: bytes=32 time=1ms TTL=64\n\nPackets: Sent = 4, Received = 4, Lost = 0";
        } else if (command.value === "ipconfig") {
            output.textContent = "C:\\NetReady> ipconfig\n\nWindows IP Configuration\n\nEthernet Adapter:\nIPv4 Address: 192.168.1.10\nSubnet Mask: 255.255.255.0\nDefault Gateway: 192.168.1.1";
        } else if (command.value === "tracert") {
            output.textContent = "C:\\NetReady> tracert example.com\n\nTracing simulated route to example.com\n\n1    1 ms    192.168.1.1\n2    8 ms    198.51.100.1\n3   15 ms    203.0.113.10\n\nTrace complete.";
        }
    });
}
// I added a clear button to reset the networking terminal.
if (clearButton && output) {
    clearButton.addEventListener("click", function() {
        output.textContent = "NetReady Network Lab\nReady to run a command...";
    });
}
// I updated my cybersecurity quiz to calculate scores for five questions.
const quiz = document.getElementById("security-quiz");
const quizResult = document.getElementById("quiz-result");
if (quiz && quizResult) {
    quiz.addEventListener("submit", function(event) {
        event.preventDefault();
        let score = 0;
        if (quiz.elements["question1"].value === "b") {
            score++;
        }
        if (quiz.elements["question2"].value === "a") {
            score++;
        }
        if (quiz.elements["question3"].value === "c") {
            score++;
        }
        if (quiz.elements["question4"].value === "b") {
            score++;
        }
        if (quiz.elements["question5"].value === "a") {
            score++;
        }
        const percentage = Math.round(score / 5 * 100);
        if (score === 5) {
            quizResult.textContent = "Mission Complete! You scored 5/5 (100%). Excellent work!";
        } else if (score >= 3) {
            quizResult.textContent = "Good work! You scored " + score + "/5 (" + percentage + "%). Keep building your security knowledge.";
        } else {
            quizResult.textContent = "Keep Training! You scored " + score + "/5 (" + percentage + "%). Review the security concepts and try again.";
        }
    });
    // I added this so visitors can reset the quiz and try again.
    quiz.addEventListener("reset", function() {
        quizResult.textContent = "";
    });
}
// I added this code to recommend certifications based on a visitor's interests.
const certForm = document.getElementById("cert-form");
const certInterest = document.getElementById("cert-interest");
const certResult = document.getElementById("cert-result");
if (certForm && certInterest && certResult) {
    certForm.addEventListener("submit", function(event) {
        event.preventDefault();
        if (certInterest.value === "support") {
            certResult.textContent = "Recommended Path: CompTIA A+. Start by learning computer hardware, operating systems, and technical troubleshooting.";
        } else if (certInterest.value === "networking") {
            certResult.textContent = "Recommended Path: Network+ or Cisco CCNA. Focus on IP addressing, routing, switching, and network troubleshooting.";
        } else if (certInterest.value === "security") {
            certResult.textContent = "Recommended Path: CompTIA Security+. Build your networking knowledge and study cybersecurity fundamentals.";
        } else if (certInterest.value === "cloud") {
            certResult.textContent = "Recommended Path: Microsoft Azure Fundamentals. Start by learning cloud computing concepts and services.";
        }
    });
}
// I added this code to help visitors explore possible IT careers.
const careerForm = document.getElementById("career-form");
const careerInterest = document.getElementById("career-interest");
const careerResult = document.getElementById("career-result");
if (careerForm && careerInterest && careerResult) {
    careerForm.addEventListener("submit", function(event) {
        event.preventDefault();
        if (careerInterest.value === "networking") {
            careerResult.textContent = "Explore Network Administration! You may enjoy configuring network devices, troubleshooting connections, and maintaining computer networks.";
        } else if (careerInterest.value === "security") {
            careerResult.textContent = "Explore Cybersecurity! You may enjoy investigating security threats, protecting information, and monitoring computer systems.";
        } else if (careerInterest.value === "support") {
            careerResult.textContent = "Explore IT Support! You may enjoy helping users, troubleshooting computers, and solving technical problems.";
        }
    });
}
// I added resource filters so visitors can find learning materials more easily.
const filterButtons = document.querySelectorAll(".filter-btn");
const resourceCards = document.querySelectorAll(".resource-card");
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const category = button.getAttribute("data-filter");
        filterButtons.forEach(function(item) {
            item.classList.remove("selected");
            item.setAttribute("aria-pressed", "false");
        });
        button.classList.add("selected");
        button.setAttribute("aria-pressed", "true");
        resourceCards.forEach(function(card) {
            const cardCategory = card.getAttribute("data-category");
            if (category === "all" || category === cardCategory) {
                card.hidden = false;
            } else {
                card.hidden = true;
            }
        });
    });
});
// I added this code to calculate and display learning progress.
const studyChecks = document.querySelectorAll(".study-check");
const studyProgress = document.getElementById("study-progress");
const progressText = document.getElementById("progress-text");
const studyMessage = document.getElementById("study-message");
const resetProgress = document.getElementById("reset-progress");
function updateProgress() {
    let completed = 0;
    studyChecks.forEach(function(check) {
        if (check.checked) {
            completed++;
        }
    });
    const progress = Math.round(completed / studyChecks.length * 100);
    studyProgress.value = progress;
    progressText.textContent = progress + "%";
    if (progress === 100) {
        studyMessage.textContent = "Mission Complete! You finished every learning goal.";
    } else if (progress >= 50) {
        studyMessage.textContent = "Great progress! Keep building your IT knowledge.";
    } else if (progress > 0) {
        studyMessage.textContent = "Good start! You completed " + completed + " of " + studyChecks.length + " learning goals.";
    } else {
        studyMessage.textContent = "Your learning journey starts here.";
    }
}
// I used local storage to save learning goals in the visitor's browser.
function saveProgress() {
    studyChecks.forEach(function(check) {
        try {
            localStorage.setItem("netready-" + check.value, check.checked);
        } catch (error) {
            // I allowed the checklist to work even if browser storage is unavailable.
        }
    });
}
// I added this so saved progress returns when the visitor opens the page again.
if (studyChecks.length > 0 && studyProgress && progressText && studyMessage) {
    studyChecks.forEach(function(check) {
        try {
            check.checked = localStorage.getItem("netready-" + check.value) === "true";
        } catch (error) {
            check.checked = false;
        }
        check.addEventListener("change", function() {
            updateProgress();
            saveProgress();
        });
    });
    updateProgress();
}
// I created a reset button to clear completed learning goals.
if (resetProgress && studyProgress && progressText && studyMessage && studyChecks.length > 0) {
    resetProgress.addEventListener("click", function() {
        studyChecks.forEach(function(check) {
            check.checked = false;
        });
        updateProgress();
        saveProgress();
    });
}
