# Quick JS

Quick JS here means browser-side JavaScript. It is not automatically Bloxd World Code.

## Variables

```js
const gameName = "Bloxd";
let score = 0;
score += 10;
```

Use `const` when you do not reassign a binding, and `let` when you do.

## Functions

```js
const greet = (name) => `Hello, ${name}`;

console.log(greet("Bloxd"));
```

## Conditions

```js
if (score >= 100) {
  console.log("Complete");
} else {
  console.log("Keep going");
}
```

## Loops

```js
for (let i = 0; i < 5; i++) {
  console.log(i);
}

const names = ["Alex", "Sam", "Taylor"];
names.forEach(name => console.log(name));
```

## Arrays and objects

```js
const items = ["Wood", "Stone", "Iron"];

const player = {
  username: "Player",
  level: 10
};

console.log(items[0]);
console.log(player.username);
```

## Useful browser DOM methods

| API | Purpose |
|---|---|
| `document.querySelector(selector)` | First matching element |
| `document.querySelectorAll(selector)` | All matching elements |
| `document.getElementById(id)` | Find by ID |
| `document.createElement(tag)` | Create an element |
| `element.textContent` | Read or set text |
| `element.innerText` | Read visible text |
| `element.classList.add(name)` | Add a class |
| `element.classList.remove(name)` | Remove a class |
| `element.classList.toggle(name)` | Toggle a class |
| `element.getAttribute(name)` | Read an attribute |
| `element.setAttribute(name, value)` | Set an attribute |
| `element.addEventListener(type, fn)` | Listen for an event |
| `element.remove()` | Remove an element |

These browser APIs only apply when the script is running in a browser context that exposes the DOM and permits the operation.

## Query an element safely

```js
const shop = document.querySelector(".ShopBody");

if (shop) {
  console.log("Shop element found");
} else {
  console.log("Shop element is not currently present");
}
```

## Inspect matching elements

```js
const shopItems = document.querySelectorAll(".ShopItem");

console.log("Found:", shopItems.length);

shopItems.forEach((item, index) => {
  console.log(index, item.className, item.textContent);
});
```

## Events

```js
const button = document.querySelector("button");

if (button) {
  button.addEventListener("click", () => {
    console.log("Button clicked");
  });
}
```

Keyboard example:

```js
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    console.log("Escape pressed");
  }
});
```

## MutationObserver

Useful for detecting dynamically inserted page elements:

```js
const observer = new MutationObserver(() => {
  const shop = document.querySelector(".ShopBody");
  if (shop) console.log("Shop is present");
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});

// Stop observing when finished:
// observer.disconnect();
```

Avoid creating an observer that repeatedly inserts elements without checking whether they already exist.
