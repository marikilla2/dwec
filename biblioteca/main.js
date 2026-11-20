export const libros = [
  {
    id: 1,
    titulo: "El Quijote",
    autor: "Cervantes",
    año: 1605,
    prestado: false,
  },
  { id: 2, titulo: "La Regenta", autor: "Clarín", año: 1885, prestado: true },
  { id: 3, titulo: "Niebla", autor: "Unamuno", año: 1914, prestado: false },
  { id: 4, titulo: "Nada", autor: "Carmen Laforet", año: 1945, prestado: true },
  {
    id: 5,
    titulo: "Patria",
    autor: "Fernando Aramburu",
    año: 2016,
    prestado: false,
  },
];

import { getDisponibles, getTitulos, buscarLibro } from "./helpers/utils.js";

console.log(getDisponibles(libros));
console.log(getTitulos(libros));
console.log(buscarLibro(libros, "Niebla"));

const ul = document.querySelector("#lista");
function pintarLista(lista) {
  ul.replaceChildren();

  lista.forEach((l) => {
    const li = document.createElement("li");
    li.textContent = `${l.titulo} - ${l.autor} - ${l.año}`;
    li.classList.add("libro");
    if (l.prestado) {
      li.classList.add("prestado");
    }
    li.dataset.id = l.id;

    li.addEventListener("mouseenter", () => {
      li.classList.add("encima");
    });

    li.addEventListener("mouseleave", () => {
      li.classList.remove("encima");
    });

    li.addEventListener("click", (event) => {
      if (li.classList.contains("seleccionado")) {
        li.classList.remove("seleccionado");
      } else {
        li.classList.add("seleccionado");
      }
      console.log(
        `Has seleccionado el libro con id ${event.target.dataset.id}`,
      );
    });
    ul.append(li);
  });
}

pintarLista(libros);

const titulo = document.querySelector("#titulo");
titulo.textContent = "Biblioteca del IES";

const resumen = document.querySelector("#resumen");
resumen.textContent = `${libros.length} libros - ${getDisponibles(libros).length} disponibles - ${libros.length - getDisponibles(libros).length} prestados`;

const btnTodos = document.querySelector("#btn-todos");

btnTodos.addEventListener("click", () => {
  pintarLista(libros);
});

const btnDisponibles = document.querySelector("#btn-disponibles");

btnDisponibles.addEventListener("click", () => {
  pintarLista(getDisponibles(libros));
});

const btnPrestados = document.querySelector("#btn-prestados");

btnPrestados.addEventListener("click", () => {
  pintarLista(libros.filter((libro) => libro.prestado));
});

const inputBuscar = document.querySelector("#buscar");
const btnBuscar = document.querySelector("#btn-buscar");
const resultado = document.querySelector("#resultado");

btnBuscar.addEventListener("click", () => {
  const tituloBuscado = inputBuscar.value;
  const libro = buscarLibro(libros, tituloBuscado);

  if (tituloBuscado === "") {
    resultado.textContent = "Escribe un título";
  } else if (!libro) {
    resultado.textContent = "No tenemos ese libro";
  } else if (libro.prestado) {
    resultado.textContent = `${libro.titulo} está prestado`;
  } else {
    resultado.textContent = `${libro.titulo} está disponible (${libro.autor}, ${libro.año})`;
  }
});

const btnVaciar = document.querySelector("#btn-vaciar");

btnVaciar.addEventListener("click", () => {
  if (confirm("¿Seguro que quieres vaciar la lista?")) {
    ul.replaceChildren();
    resumen.textContent = "Lista vaciada";
  }
});
