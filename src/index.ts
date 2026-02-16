// console.log("connecting....");

type Gender = "male" | "female" | "others";

// const firstname: string = "poushali";
// const contact: number = 86986;
// const isEmployess: boolean = false;
// let valuenotdefine: undefined;
// let valuemaycoming: null;
// // let anytype: any = "fgfgf" / 3565/ true/ {}/null
// let notknow: unknown = "hgrfj"


interface Person {
    name: string;
    email: string;
    gender: Gender;
    password: string;
}

// type Person = {
//      name: string;
//     email: string;
//     gender: Gender;
//     password: string;   
// }

// interface EmployeeDetails extends Person {
//     isEmployee: boolean
// }

let personList: Person[] = JSON.parse(localStorage.getItem("personlist") as string) || [];

console.log("person list in global", personList);

function renderList (){
 const list = document.getElementById("list") as HTMLUListElement;
 list.innerHTML="" ;
 personList.forEach((person)=>{
    const li = document.createElement("li");
    li.innerHTML = `name: ${person.name}, email: ${person.email}`
    list.appendChild(li);
 })  
}

window.onload = ()=>{
    renderList();
}

const handleSubmit = (event: Event) =>{
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    console.log("form", form);
    const name = form.fname.value as string;
    const email = form.email.value as string;
    const gender = form.gender.value as Gender;
    const password = form.password.value as string;

    const person: Person = {name, email, gender, password};
    console.log("person", person);
    personList.push(person);
    localStorage.setItem("personlist", JSON.stringify(personList))
    form.reset();
    renderList();
}

const handleChange = (event: Event)=>{
    console.log("event", event);
}
