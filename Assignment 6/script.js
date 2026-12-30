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
    // const value = document.getElementById(id).value;

    // // Spaces can be part of a password, so do not trim those two
    // if (id === "password" || id === "confirm") return value;
    // return value.trim();
}