/* =====================================================
   DAY 1 – TypeScript Basics
   ===================================================== */

// Primitive Types
let userName: string = "Ravi";
let age: number = 22;
let isActive: boolean = true;

// Array
let skills: string[] = ["TS", "JS", "React"];

// Tuple
let userTuple: [string, number] = ["Ravi", 22];

// Object Type
let user: { name: string; age: number } = {
  name: "Ravi",
  age: 22,
};

// Function with types
function greet(name: string): string {
  return `Hello ${name}`;
}
console.log(greet(userName));

// Interface
interface Person {
  name: string;
  age: number;
}

const person1: Person = {
  name: "John",
  age: 30,
};

// Type Alias
type ID = string | number;
let userId: ID = "12345";


/* =====================================================
   DAY 2 – Advanced Types
   ===================================================== */

// Union Types
let value: string | number;
value = "Hello";
value = 100;

// Optional Properties
interface Employee {
  id: number;
  name: string;
  department?: string;
}

const emp1: Employee = {
  id: 1,
  name: "Sam",
};

// Enums
enum Role {
  Admin,
  User,
  Guest,
}

let userRole: Role = Role.Admin;

// Literal Types
type Status = "success" | "error" | "loading";
let apiStatus: Status = "success";

// Utility Types
interface Product {
  id: number;
  name: string;
  price: number;
}

type PartialProduct = Partial<Product>;
type ProductNameOnly = Pick<Product, "name">;
type ProductWithoutPrice = Omit<Product, "price">;
type ProductRecord = Record<string, Product>;

// Generics
function identity<T>(value: T): T {
  return value;
}

console.log(identity<string>("Generic Function"));
console.log(identity<number>(100));


/* =====================================================
   DAY 3 – Classes & OOP
   ===================================================== */

class Animal {
  constructor(public name: string) {}

  makeSound(): void {
    console.log("Animal sound");
  }
}

class Dog extends Animal {
  constructor(name: string, public breed: string) {
    super(name);
  }

  makeSound(): void {
    console.log("Bark 🐶");
  }
}

const dog1 = new Dog("Tommy", "Labrador");
dog1.makeSound();

// Access Modifiers
class BankAccount {
  private balance: number = 0;

  deposit(amount: number) {
    this.balance += amount;
  }

  getBalance() {
    return this.balance;
  }
}

const account = new BankAccount();
account.deposit(1000);
console.log(account.getBalance());

// Abstract Class
abstract class Shape {
  abstract calculateArea(): number;
}

class Circle extends Shape {
  constructor(private radius: number) {
    super();
  }

  calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

const circle = new Circle(5);
console.log(circle.calculateArea());


/* =====================================================
   DAY 4 – Type Guards & Type Assertions
   ===================================================== */

// Type Guard using typeof
function printId(id: string | number) {
  if (typeof id === "string") {
    console.log("String ID:", id.toUpperCase());
  } else {
    console.log("Number ID:", id.toFixed(2));
  }
}

printId("abc");
printId(123);

// Custom Type Guard
interface Cat {
  meow(): void;
}

interface Bird {
  fly(): void;
}

function isCat(animal: Cat | Bird): animal is Cat {
  return (animal as Cat).meow !== undefined;
}

function handleAnimal(animal: Cat | Bird) {
  if (isCat(animal)) {
    animal.meow();
  } else {
    animal.fly();
  }
}

// Type Assertion
let someValue: unknown = "Hello TypeScript";
let strLength: number = (someValue as string).length;
console.log(strLength);


/* =====================================================
   DAY 5 – Async, Promise, Prototype
   ===================================================== */

// Promise
function fetchData(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data fetched");
    }, 1000);
  });
}

// Async / Await
async function getData() {
  const data = await fetchData();
  console.log(data);
}

getData();

// Rest Operator
function sum(...numbers: number[]): number {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log(sum(1, 2, 3, 4));

// Spread Operator
const nums = [1, 2, 3];
const newNums = [...nums, 4, 5];
console.log(newNums);

// Prototype Example
function PersonConstructor(this: any, name: string) {
  this.name = name;
}

PersonConstructor.prototype.sayHello = function () {
  console.log(`Hello, my name is ${this.name}`);
};

const person2 = new (PersonConstructor as any)("Ravi");
person2.sayHello();
