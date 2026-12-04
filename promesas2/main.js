import { fetchCarMakes } from "./services/carApi.js";
import { createLabel } from "./components/header.js";

const marcas = await fetchCarMakes();
console.log(marcas);

const contenedor = document.querySelector(".radio-group");

marcas.forEach((marca) => {
  const etiqueta = createLabel(marca, "radio-option");
  contenedor.append(etiqueta);
});
