const people = {
  person1: {
    nombre: "Laura",

    edad: 28,

    ciudad: "Madrid",
  },

  person2: {
    nombre: "Carlos",

    edad: 34,

    ciudad: "Barcelona",
  },

  person3: {
    nombre: "María",

    edad: 22,

    ciudad: "Sevilla",
  },

  person4: {
    nombre: "Javier",

    edad: 40,

    ciudad: "Valencia",
  },
};

console.log(people);
let claves = Object.keys(people);
console.log(claves);
let valores = Object.values(people);
console.log(valores);

valores.forEach((persona) => {
  console.log(persona.nombre);
});
console.log(valores[1].edad);
