export class Person {
  #name;
  #age;

  constructor(name, age) {
    this.#name = name;
    this.#age = age;
  }

  get name() {
    return this.#name;
  }
  get age() {
    return this.#age;
  }
  set name(value) {
    this.#name = value;
  }
  set age(value) {
    this.#age = value;
  }
}
