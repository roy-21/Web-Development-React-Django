const url = "https://jsonplaceholder.typicode.com/users";

const cards = document.getElementById("cards");
const message = document.getElementById("message");
const retryButton = document.getElementById("retryButton");

// Makes one HTML element with a class and some text
function createElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

// Makes the card of one user
function createCard(user) {
    const card = createElement("article", "card", "");

    card.append(
        createElement("div", "circle", user.name[0]),
        createElement("h2", "", user.name),
        createElement("p", "company", user.company.name),
        createElement("p", "", user.email),
        createElement("p", "", user.phone),
        createElement("p", "", user.address.city)
    );

    return card;
}

// Gets the users from the API and shows them
async function loadUsers() {
    message.textContent = "Loading...";
    retryButton.hidden = true;

    try {
        // 1. Ask the server for the data and wait for the answer
        const response = await fetch(url);

        // fetch does not fail on errors like 404 or 500, so check it here
        if (!response.ok) {
            throw new Error("Server answered with " + response.status);
        }

        // 2. Turn the JSON text into a JavaScript array
        const users = await response.json();

        // 3. Make a card for every user
        for (const user of users) {
            cards.append(createCard(user));
        }

        message.textContent = users.length + " users from JSONPlaceholder";
    } catch (error) {
        // No internet, or the server had a problem
        console.error(error);
        message.textContent = "Could not load the users. Check your internet and try again.";
        retryButton.hidden = false;
    }
}

retryButton.addEventListener("click", loadUsers);

loadUsers();
