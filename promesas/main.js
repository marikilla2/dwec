import { Person } from "./Person.js";
import { people } from "./mockPerson.js";
import { parseToPersonClass } from "./utils.js";
const body = document.querySelector("body");

// parseToPersonClass(people)
//   .then((result) => {
//     console.log(result);
//     result.forEach((person) => {
//       const p = document.createElement("p");
//       p.textContent = `Name: ${person.name}, Age: ${person.age}`;
//       body.append(p);
//     });
//   })
//   .catch((error) => {
//     console.log(error);
//   })
//   .finally(() => console.log("Termina"));

// try {
//   const arrayPersona = await parseToPersonClass(people);
//   console.log(arrayPersona);
//   arrayPersona.forEach((person) => {
//     const p = document.createElement("p");
//     p.textContent = `Name: ${person.name}, Age: ${person.age}`;
//     body.append(p);
//   });
// } catch (error) {
//   console.log(error);
// }

const init = async () => {
  const arrayPersona = await parseToPersonClass(people);
  console.log(arrayPersona);
  arrayPersona.forEach((person) => {
    const p = document.createElement("p");
    p.textContent = `Name: ${person.name}, Age: ${person.age}`;
    body.append(p);
  });
};

init();
