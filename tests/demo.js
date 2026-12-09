import { expect } from "@playwright/test";
let a = 15;
console.log(a);
let b = "Hello";
console.log(b);
let c = true;
console.log(c);
let d = "Hello World";
console.log(d);
let e = [1, 2, 3, 4, 5];
console.log(e);
let f = ["Hello", "World"];
console.log(f[0]);
let g = [true, false];
console.log(g);
let h = [1, "Hello", true];
console.log(h);
let i = [1, "Hello", true];
console.log(i);
let person = {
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
function greet(name) {
    console.log("Hello", name);
}
greet("John");
const sum = (a, b) => {
    return a + b;
};
console.log(sum(1, 2));
class Person {
    name;
    age;
    isStudent;
    constructor(name, age, isStudent) {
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
const carYear = 2001;
const carType = "Toyota";
const carModel = "Corolla";
const car = {
    year: carYear,
    type: carType,
    model: carModel,
};
console.log(car);
const rectangle = {
    height: 12,
    width: 18,
};
console.log("Area is:", rectangle.height * rectangle.width);
class CartPage {
    page;
    checkoutBtn;
    constructor(page) {
        this.page = page;
        this.checkoutBtn = page.locator("text=Checkout");
    }
    async verifyProductDisplayedOnCartPage(productName) {
        const isVisible = await this.page.locator(`h3:has-text("${productName}")`).isVisible();
        console.log(isVisible);
        expect(isVisible).toBeTruthy();
    }
    async navigateToCheckout() {
        await this.checkoutBtn.click();
    }
}
export default CartPage;
