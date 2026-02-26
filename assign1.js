let events = JSON.parse(localStorage.getItem("events")) || [];

function saveToLocal() {
    localStorage.setItem("events", JSON.stringify(events));
}

function addEvent() {
    const title = document.getElementById("title").value;
    const date = document.getElementById("date").value;
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value;

    if (!title || !date) {
        alert("Title and Date are required!");
        return;
    }

    const event = { title, date, category, description };
    events.push(event);
    saveToLocal();
    showEvents();
    clearInputs();
}

function showEvents() {
    const eventList = document.getElementById("eventList");

    if (events.length === 0) {
        eventList.innerHTML = "No events yet. Add your first event!";
        return;
    }

    eventList.innerHTML = "";

    events.forEach((event, index) => {
        eventList.innerHTML += `
            <div class="event-item">
                <strong>${event.title}</strong><br>
                📅 ${event.date}<br>
                📁 ${event.category}<br>
                📝 ${event.description}<br>
                <button class="delete-btn" onclick="deleteEvent(${index})">Delete</button>
            </div>
        `;
    });
}

function deleteEvent(index) {
    events.splice(index, 1);
    saveToLocal();
    showEvents();
}

function addSampleEvents() {
    events.push(
        { title: "Hackathon", date: "2026-03-10", category: "Tech", description: "Coding competition" },
        { title: "Workshop", date: "2026-04-05", category: "Education", description: "AI Workshop" }
    );
    saveToLocal();
    showEvents();
}

function clearInputs() {
    document.getElementById("title").value = "";
    document.getElementById("date").value = "";
    document.getElementById("category").value = "";
    document.getElementById("description").value = "";
}

function showMessage() {
    const message = document.getElementById("domInput").value;
    document.getElementById("domOutput").innerText = message;
}

window.onload = showEvents;