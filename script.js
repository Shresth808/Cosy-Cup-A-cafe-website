let queue = JSON.parse(localStorage.getItem("queue")) || [];
const queueList = document.getElementById("queueList");
const form = document.getElementById("queueForm");
const nameInput = document.getElementById("name");
const resetBtn = document.getElementById("resetBtn");

function renderQueue() {
    queueList.innerHTML = "";
    if (queue.length === 0) {
        queueList.innerHTML = "<li>The queue is empty.</li>";
    } else {
        queue.forEach((person, index) => {
            const li = document.createElement("li");
            li.textContent = `${index + 1}. ${person}`;
            queueList.appendChild(li);
        });
    }
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    if (name) {
        queue.push(name);
        localStorage.setItem("queue", JSON.stringify(queue));
        nameInput.value = "";
        renderQueue();
        alert("You have been added to the queue!");
    }
});

resetBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to reset the queue?")) {
        queue = [];
        localStorage.removeItem("queue");
        renderQueue();
    }
});

// Initial render of the queue when the page loads
renderQueue();