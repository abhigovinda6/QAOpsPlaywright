import { expect, type Locator, type Page } from "@playwright/test";

let a: number = 15;
console.log(a);

let b: string = "Hello";
console.log(b);

let c: boolean = true;
console.log(c);

let d: any = "Hello World";
console.log(d);

let e: number[] = [1, 2, 3, 4, 5];
console.log(e);

let f: string[] = ["Hello", "World"];
console.log(f[0]);

let g: boolean[] = [true, false];
console.log(g);

let h: any[] = [1, "Hello", true];
console.log(h);

let i: [number, string, boolean] = [1, "Hello", true];
console.log(i);

let person: { name: string; age: number; isStudent: boolean } = {
  name: "John",
  age: 30,
  isStudent: true,
};
console.log("Person:", person.name);

let employee = {
  name: "John",
  age: 30,
  isStudent: true,
};

console.log("Employee:", employee.name);

function greet(name: string) {
  console.log("Hello", name);
}

greet("John");

const sum = (a: number, b: number): number => {
  return a + b;
};

console.log(sum(1, 2));

class Person {
  name: string;
  age: number;
  isStudent: boolean;

  constructor(name: string, age: number, isStudent: boolean) {
    this.name = name;
    this.age = age;
    this.isStudent = isStudent;
  }

  greet() {
    console.log("Hello", this.name);
  }
}

const person1 = new Person("John", 30, true);
person1.greet();

//type alias

// Try creating a new Car using the alias provided
type CarYear = number;
type CarType = string;
type CarModel = string;
type Car = {
  year: CarYear;
  type: CarType;
  model: CarModel;
};

const carYear: CarYear = 2001;
const carType: CarType = "Toyota";
const carModel: CarModel = "Corolla";
const car: Car = {
  year: carYear,
  type: carType,
  model: carModel,
};

console.log(car);

interface Rectangle {
  height: number;
  width: number;
}

const rectangle: Rectangle = {
  height: 12,
  width: 18,
};

console.log("Area is:", rectangle.height * rectangle.width);

class CartPage {
  page: Page;
  checkoutBtn: Locator;
  constructor(page: any) {
    this.page = page;
    this.checkoutBtn = page.locator("text=Checkout");
  }

  async verifyProductDisplayedOnCartPage(productName: string) {
    const isVisible = await this.page.locator(`h3:has-text("${productName}")`).isVisible();
    console.log(isVisible);
    expect(isVisible).toBeTruthy();
  }

  async navigateToCheckout() {
    await this.checkoutBtn.click();
  }
}

export default CartPage;
