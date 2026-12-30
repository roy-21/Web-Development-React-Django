const form = document.getElementById("regForm");
const success = document.getElementById("success");
const peopleSection = document.getElementById("people");
const list = document.getElementById("list");
const showButton = document.getElementById("showButton");

// Take the saved people from the browser. The first time there is nothing, so use an empty array.
let people = JSON.parse(localStorage.getItem("registeredPeople")) || [];
