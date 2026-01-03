let hour = new Date().getHours();
let statusText = document.getElementById("status");

if (hour >=9 && hour < 21) {
    statusText.textContent = "We are OPEN";
    statusText.className = "open";
} else {
    statusText.textContent = "We are CLOSED";
    statusText.className = "closed";
}
