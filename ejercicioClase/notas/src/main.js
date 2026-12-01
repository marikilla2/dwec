import alumnos from "alumnos.json";
import { getAprobados, getPorCurso, formatearNota } from "./helpers/utils";

console.log(`Alumnos cargados: ${alumnos.length}`);

const h1 = document.querySelector("#titulo");
h1.textContent = "Notas de 2º";

const total = alumnos.length;
const aprobados = getAprobados(alumnos).length;
const suspensos = total - aprobados;
const resumen = document.querySelector("#resumen");

resumen.textContent = `${total} alumnos ${aprobados} aprobados ${suspensos} suspensos`;

const ulAlumnos = document.querySelector("#alumnos");

function pintarAlumnos(lista) {
  ulAlumnos.replaceChildren();

  lista.forEach((alumno) => {
    const li = document.createElement("li");
    li.textContent = `${alumno.nombre} – ${alumno.curso} – ${formatearNota(alumno.nota)}`;
    li.classList.add("alumno");
    if (alumno.nota < 5) {
      li.classList.add("suspenso");
    }
    ulAlumnos.append(li);
  });
}

pintarAlumnos(alumnos);

const filtros = document.querySelector("#filtros");
const cursos = ["Todos", "DAW", "DAM"];
cursos.forEach((curso) => {
  const boton = document.createElement("button");
  boton.textContent = curso;
  boton.addEventListener("click", () => {
    // 2a. Quitar "activo" de TODOS los botones
    filtros.querySelectorAll("button").forEach((b) => {
      b.classList.remove("activo");
    });

    // 2b. Ponérsela solo a este
    boton.classList.add("activo");

    // 2c. Pintar la lista que toca
    if (curso === "Todos") {
      pintarAlumnos(alumnos);
    } else {
      pintarAlumnos(getPorCurso(alumnos, curso));
    }
  });
});
