const form = document.getElementById("regForm");
const success = document.getElementById("success");
const peopleSection = document.getElementById("people");
const list = document.getElementById("list");
const showButton = document.getElementById("showButton");

// Take the saved people from the browser. The first time there is nothing, so use an empty array.
let people = JSON.parse(localStorage.getItem("registeredPeople")) || [];

// ---------- 1. Validation ----------
// Each function returns an error message, or "" if the value is correct.

function checkName(name) {
    if (name === "") return "Name is required";
    if (name.length < 3) return "Name must be at least 3 characters";
    if (/[0-9০-৯]/.test(name)) return "Name cannot contain numbers";
    return "";
}

function checkEmail(email) {
    // something @ something . something, with no spaces
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") return "Email is required";
    if (!pattern.test(email)) return "Enter a valid email";
    return "";
}

function checkEmail(email) {
    // something @ something . something, with no spaces
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") return "Email is required";
    if (!pattern.test(email)) return "Enter a valid email";
    return "";
}

function checkDob(dob) {
    if (dob === "") return "Date of birth is required";

    const age = getAge(dob);
    if (age < 0) return "Date cannot be in the future";
    if (age < 13) return "You must be at least 13";
    if (age > 120) return "Enter a valid date";
    return "";
}

function checkGender(gender) {
    if (gender === "") return "Select a gender";
    return "";
}

function checkPassword(password) {
    if (password === "") return "Password is required";
    if (password.length < 6) return "Use at least 6 characters";
    return "";
}

function checkConfirm(confirm) {
    if (confirm === "") return "Type the password again";
    if (confirm !== getValue("password")) return "Passwords do not match";
    return "";
}

// Which function checks which field
const checks = {
    name: checkName,
    email: checkEmail,
    phone: checkPhone,
    dob: checkDob,
    gender: checkGender,
    password: checkPassword,
    confirm: checkConfirm
};

// ---------- 2. Small helpers ----------

function getValue(id) {
    const value = document.getElementById(id).value;

    // Spaces can be part of a password, so do not trim those two
    if (id === "password" || id === "confirm") return value;
    return value.trim();
}

// ---------- 2. Small helpers ----------

function getValue(id) {
    const value = document.getElementById(id).value;

    //Spaces can be part of a password, so do not trim those two
    if (id === "password" || id === "confirm") return value;
    return value.trim();
}















//--------------------------------------------------------------------------


// // Checks one field, shows the result, and returns true or false
// function validateField(id) {
//     const input = document.getElementById(id);
//     const message = checks[id](getValue(id));

//     document.getElementById(id + "Error").textContent = message;
//     input.classList.toggle("invalid", message !== "");
//     input.classList.toggle("valid", message === "");
//     input.setAttribute("aria-invalid", message !== "");

//     return message === "";
// }

// // ---------- 3. Live card ----------

// function updateLiveCard() {
//     const name = getValue("name");
//     const info = [];

//     if (checkDob(getValue("dob")) === "") info.push(getAge(getValue("dob")) + " years");
//     if (getValue("gender") !== "") info.push(getValue("gender"));

//     document.getElementById("liveLetter").textContent = name === "" ? "?" : name[0].toUpperCase();
//     document.getElementById("liveName").textContent = name || "Your name";
//     document.getElementById("liveEmail").textContent = getValue("email") || "Your email";
//     document.getElementById("livePhone").textContent = getValue("phone") || "Your phone";
//     document.getElementById("liveInfo").textContent = info.join(", ") || "Age and gender";
// }

// // ---------- 4. Registered people ----------

// // localStorage can only keep text, so JSON.stringify turns the array into text
// function savePeople() {
//     localStorage.setItem("registeredPeople", JSON.stringify(people));
// }

// // Makes the card of one person
// function createCard(person) {
//     const card = document.createElement("article");
//     card.className = "person";

//     const title = document.createElement("h3");
//     title.textContent = person.name;
//     card.append(title);

//     const lines = [person.email, person.phone, getAge(person.dob) + " years, " + person.gender];
//     for (const line of lines) {
//         const p = document.createElement("p");
//         p.textContent = line;
//         card.append(p);
//     }

//     const removeButton = document.createElement("button");
//     removeButton.type = "button";
//     removeButton.textContent = "Remove";
//     removeButton.setAttribute("aria-label", "Remove " + person.name);
//     removeButton.addEventListener("click", function () {
//         // Keep everyone except this person
//         people = people.filter(function (p) {
//             return p !== person;
//         });
//         savePeople();
//         showPeople();
//     });
//     card.append(removeButton);

//     return card;
// }

// // Clears the list and makes all the cards again from the array
// function showPeople() {
//     list.textContent = "";
//     for (const person of people) {
//         list.append(createCard(person));
//     }

//     document.getElementById("count").textContent = people.length;
//     peopleSection.hidden = people.length === 0;
// }

// // ---------- 5. Show and hide the passwords ----------

// function setPasswordType(type) {
//     document.getElementById("password").type = type;
//     document.getElementById("confirm").type = type;

//     const isHidden = type === "password";
//     showButton.textContent = isHidden ? "Show" : "Hide";
//     showButton.setAttribute("aria-label", isHidden ? "Show passwords" : "Hide passwords");
// }

// showButton.addEventListener("click", function () {
//     const isHidden = document.getElementById("password").type === "password";
//     setPasswordType(isHidden ? "text" : "password");
// });

// // ---------- 6. Events ----------

// for (const id in checks) {
//     const input = document.getElementById(id);

//     // While typing: update the card, and check again if the field was already checked
//     input.addEventListener("input", function () {
//         success.textContent = "";
//         updateLiveCard();

//         if (input.hasAttribute("aria-invalid")) validateField(id);

//         // A new password can make the confirm field wrong or right
//         if (id === "password" && getValue("confirm") !== "") validateField("confirm");
//     });

//     // When the user leaves the field: check it, but only if something was typed
//     input.addEventListener("blur", function () {
//         if (getValue(id) !== "") validateField(id);
//     });
// }

// form.addEventListener("submit", function (event) {
//     // Stop the page from reloading
//     event.preventDefault();

//     // Check every field and remember the first wrong one
//     let firstWrong = "";
//     for (const id in checks) {
//         const isCorrect = validateField(id);
//         if (!isCorrect && firstWrong === "") firstWrong = id;
//     }

//     // Stop here if anything is wrong
//     if (firstWrong !== "") {
//         success.textContent = "";
//         document.getElementById(firstWrong).focus();
//         return;
//     }

//     // Everything is correct. The password is not shown or saved anywhere.
//     const person = {
//         name: getValue("name"),
//         email: getValue("email"),
//         phone: getValue("phone"),
//         dob: getValue("dob"),
//         gender: getValue("gender")
//     };

//     console.log("Form data:", person);
//     people.unshift(person); // put the new person first
//     savePeople();
//     showPeople();
//     success.textContent = "Thank you, " + person.name + "! Your form was submitted.";

//     // Make the form empty again
//     form.reset();
//     setPasswordType("password");
//     for (const id in checks) {
//         const input = document.getElementById(id);
//         input.classList.remove("valid", "invalid");
//         input.removeAttribute("aria-invalid");
//     }
//     updateLiveCard();
// });

// // When the page opens: show the saved people, and update the live card
// // because the browser may keep old values after a refresh
// showPeople();
// updateLiveCard();
