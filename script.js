
// ======================================
// 1. SELECT HTML ELEMENTS
// ======================================

const eventForm = document.getElementById("eventForm");

const eventList = document.getElementById("eventList");

const searchInput = document.getElementById("searchInput");

const message = document.getElementById("message");


// ======================================
// 2. GET TODAY'S DATE
// ======================================

function getDateAfterDays(days) {

    const date = new Date();

    date.setHours(12, 0, 0, 0);

    date.setDate(date.getDate() + days);

    return date.toISOString().split("T")[0];
}


// ======================================
// 3. PREDEFINED EVENTS ARRAY
// ======================================

let events = [

    {
        id: 1,
        name: "Tech Innovation Summit",
        date: getDateAfterDays(5),
        description: "Explore the latest technologies, artificial intelligence and digital innovation."
    },

    {
        id: 2,
        name: "Web Development Workshop",
        date: getDateAfterDays(-5),
        description: "Learn modern web development techniques using HTML, CSS and JavaScript."
    },

    {
        id: 3,
        name: "Data Science Conference",
        date: getDateAfterDays(15),
        description: "Discover data science, machine learning and future career opportunities."
    }

];


// ======================================
// 4. DISPLAY EVENTS
// ======================================

function displayEvents(eventArray = events) {

    // Clear previous event cards

    eventList.innerHTML = "";

    // Display message if no events exist

    if (eventArray.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent = "No events found.";

        eventList.appendChild(emptyMessage);

        return;
    }

    // Get today's date

    const today = getDateAfterDays(0);

    // Create event cards

    eventArray.forEach(function(event) {

        // Create card

        const card = document.createElement("div");

        card.classList.add("event-card");

        // Check whether event is past or upcoming

        if (event.date < today) {

            card.classList.add("past");

        } else {

            card.classList.add("upcoming");

        }

        // Event name

        const title = document.createElement("h3");

        title.textContent = event.name;

        // Event date

        const date = document.createElement("p");

        date.textContent = "Date: " + event.date;

        // Event description

        const description = document.createElement("p");

        description.textContent = event.description;

        // Delete button

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete Event";

        deleteButton.classList.add("delete-btn");

        // Delete event when button is clicked

        deleteButton.addEventListener("click", function() {

            deleteEvent(event.id);

        });

        // Add all elements to card

        card.appendChild(title);

        card.appendChild(date);

        card.appendChild(description);

        card.appendChild(deleteButton);

        // Add card to event list

        eventList.appendChild(card);

    });

}


// ======================================
// 5. SORT EVENTS BY DATE
// ======================================

function sortEvents() {

    events.sort(function(a, b) {

        return a.date.localeCompare(b.date);

    });

}


// ======================================
// 6. ADD NEW EVENT
// ======================================

eventForm.addEventListener("submit", function(e) {

    // Prevent page refresh

    e.preventDefault();

    // Get form values

    const name = document.getElementById("eventName").value.trim();

    const date = document.getElementById("eventDate").value;

    const description = document.getElementById("eventDescription").value.trim();


    // Validate all fields

    if (name === "" || date === "" || description === "") {

        message.textContent = "Warning! Please fill in all fields.";

        message.style.color = "red";

        return;

    }


    // Create new event object

    const newEvent = {

        id: Date.now(),

        name: name,

        date: date,

        description: description

    };


    // Add event to array

    events.push(newEvent);


    // Sort events by date

    sortEvents();


    // Display updated events

    displayEvents();


    // Show success message

    message.textContent = "Event added successfully!";

    message.style.color = "green";


    // Clear form

    eventForm.reset();

});


// ======================================
// 7. DELETE EVENT
// ======================================

function deleteEvent(id) {

    // Remove selected event from array

    events = events.filter(function(event) {

        return event.id !== id;

    });


    // Display remaining events

    displayEvents();

    message.textContent = "Event deleted successfully!";

    message.style.color = "green";

}


// ======================================
// 8. SEARCH EVENTS
// ======================================

searchInput.addEventListener("input", function() {

    // Get search text

    const searchText = searchInput.value.toLowerCase().trim();


    // Filter events by name or date

    const filteredEvents = events.filter(function(event) {

        return (

            event.name.toLowerCase().includes(searchText) ||

            event.date.includes(searchText)

        );

    });


    // Display filtered events

    displayEvents(filteredEvents);

});


// ======================================
// 9. INITIALIZE WEBSITE
// ======================================

// Sort events

sortEvents();

// Display predefined events

displayEvents();
