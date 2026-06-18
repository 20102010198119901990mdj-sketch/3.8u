////////////////////////////////////////////////////////////////////////////

const student = {
    name: "Азамат",
    age: 20,
    group: "ПИ-1-23",
    favoriteSubject: "Программирование"
};

const jsonData = JSON.stringify(student);
console.log("JSON:", jsonData);

const studentObject = JSON.parse(jsonData);
console.log("Объект:", studentObject);

////////////////////////////////////////////////////////////////////////////

////////////////////////////////////////////////////////////////////////////

const input = document.getElementById("nameInput");
const button = document.getElementById("saveBtn");
const display = document.getElementById("nameDisplay");

const savedName = localStorage.getItem("userName");

if (savedName) {
    input.value = savedName;
    display.textContent = savedName;
}

button.addEventListener("click", function () {
    const name = input.value;

    localStorage.setItem("userName", name);
    display.textContent = name;
});

////////////////////////////////////////////////////////////////////////////