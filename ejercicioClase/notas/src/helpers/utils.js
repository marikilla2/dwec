export function getAprobados(alumnos) {
  return alumnos.filter((alumno) => alumno.nota >= 5);
}

export function getPorCurso(alumnos, curso) {
  return alumnos.filter((alumno) => {
    return alumno.curso === curso;
  });
}

export function formatearNota(nota) {
  return nota.toFixed(1);
}
