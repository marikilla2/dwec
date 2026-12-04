import { people } from "./mockPerson.js";
import { Person } from "./Person.js";
// let personas = Object.values(people);
export const parseToPersonClass = (personas) => {
  return new Promise((resolve, reject) => {
    if (people === null || people === undefined || Object.keys(people) === 0) {
      reject("The people literal object is not ok");
    } else {
      const valores = Object.values(people);
      const arrayPersona = valores.map((person) => {
        return new Person(person.nombre, person.edad);
      });
      resolve(arrayPersona);
    }
  });
};
