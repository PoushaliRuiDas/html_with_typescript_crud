"use strict";
// console.log("connecting....");
// type Person = {
//      name: string;
//     email: string;
//     gender: Gender;
//     password: string;   
// }
// interface EmployeeDetails extends Person {
//     isEmployee: boolean
// }
let personList = JSON.parse(localStorage.getItem("personlist")) || [];
console.log("person list in global", personList);
function renderList() {
    const list = document.getElementById("list");
    list.innerHTML = "";
    personList.forEach((person) => {
        const li = document.createElement("li");
        li.innerHTML = `name: ${person.name}, email: ${person.email}`;
        list.appendChild(li);
    });
}
window.onload = () => {
    renderList();
};
const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.target;
    console.log("form", form);
    const name = form.fname.value;
    const email = form.email.value;
    const gender = form.gender.value;
    const password = form.password.value;
    const person = { name, email, gender, password };
    console.log("person", person);
    personList.push(person);
    localStorage.setItem("personlist", JSON.stringify(personList));
    form.reset();
    renderList();
};
const handleChange = (event) => {
    console.log("event", event);
};
//# sourceMappingURL=index.js.map