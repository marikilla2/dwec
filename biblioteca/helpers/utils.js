export function getDisponibles(libros) {
  const noprest = libros.filter((l) => {
    return l.prestado === false;
  });
  return noprest;
}

export function getTitulos(libros) {
  const mayus = libros.map((l) => l.titulo.toUpperCase());

  return mayus;
}

export function buscarLibro(libros, titulo) {
  const coincide = libros.find((l) => {
    return l.titulo == titulo;
  });

  return coincide;
}
