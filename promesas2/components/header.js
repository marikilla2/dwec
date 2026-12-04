import { fetchCars } from "../services/carApi.js";

const createInput = (name) => {
  const input = document.createElement("input");
  input.type = "radio";
  input.name = "name";
  input.value = name;
  input.addEventListener("change", async (event) => {
    console.log(event.target.value);
    const cars = await fetchCars(event.target.value);
    console.log(cars);
  });
  return input;
};

const createSpan = (text) => {
  const span = document.createElement("span");
  span.textContent = text;
  return span;
};

export const createLabel = (name, className) => {
  const label = document.createElement("label");
  label.classList.add(className);
  label.append(createInput(name), createSpan(name));
  return label;
};
