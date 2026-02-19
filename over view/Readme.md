# JavaScript Basics Guide 🚀

A beginner-friendly introduction to JavaScript fundamentals.

---

## 📌 What is JavaScript?

JavaScript is a high-level, interpreted programming language used to build interactive web applications.

It runs:
- In the browser (frontend)
- On the server using Node.js (backend)

---

## 🛠️ How to Run JavaScript

### 1️⃣ In the Browser
Open DevTools → Console tab → Write JavaScript.

### 2️⃣ Using Node.js
Install Node.js and run:

```bash
node filename.js
```

---

# 📚 JavaScript Fundamentals

---

## 1️⃣ Variables

JavaScript has 3 ways to declare variables:

```js
var name = "John";      // Old way (avoid)
let age = 25;           // Can be reassigned
const country = "USA";  // Cannot be reassigned
```

---

## 2️⃣ Data Types

### Primitive Types

```js
let str = "Hello";      // String
let num = 10;           // Number
let bool = true;        // Boolean
let empty = null;       // Null
let undef;              // Undefined
let sym = Symbol();     // Symbol
let big = 123n;         // BigInt
```

### Reference Types

```js
let arr = [1, 2, 3];          // Array
let obj = { name: "John" };   // Object
```

---

## 3️⃣ Operators

### Arithmetic

```js
+  -  *  /  %  **
```

### Comparison

```js
==   ===   !=   !==   >   <   >=   <=
```

### Logical

```js
&&   ||   !
```

---

## 4️⃣ Functions

```js
function greet(name) {
  return "Hello " + name;
}

console.log(greet("John"));
```

### Arrow Function

```js
const greet = (name) => {
  return `Hello ${name}`;
};
```

---

## 5️⃣ Conditionals

```js
if (age > 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}
```

### Ternary Operator

```js
let result = age > 18 ? "Adult" : "Minor";
```

---

## 6️⃣ Loops

### For Loop

```js
for (let i = 0; i < 5; i++) {
  console.log(i);
}
```

### While Loop

```js
let i = 0;
while (i < 5) {
  console.log(i);
  i++;
}
```

---

## 7️⃣ Arrays

```js
let fruits = ["Apple", "Banana", "Mango"];

fruits.push("Orange");
fruits.pop();
fruits.length;
```

---

## 8️⃣ Objects

```js
let user = {
  name: "John",
  age: 30,
  greet() {
    console.log("Hello!");
  }
};

console.log(user.name);
```

---

## 9️⃣ ES6 Features

### Destructuring

```js
const { name, age } = user;
```

### Spread Operator

```js
const newArr = [...fruits];
```

### Template Literals

```js
let message = `Hello ${name}`;
```

---

## 🔟 DOM Manipulation (Browser Only)

```js
document.getElementById("title").textContent = "Hello World";
```

---

# 📦 Example Project Structure

```
project/
│── index.html
│── script.js
│── README.md
```

---

# 🎯 Best Practices

- Use `const` by default
- Use `let` when reassignment is needed
- Avoid `var`
- Use `===` instead of `==`
- Keep functions small and reusable
- Write clean and readable code

---

