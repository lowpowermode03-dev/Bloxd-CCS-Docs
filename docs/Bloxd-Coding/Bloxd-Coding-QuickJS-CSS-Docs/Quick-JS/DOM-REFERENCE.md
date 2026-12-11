# Browser DOM Quick Reference

## Reading and changing content

```js
const title = document.querySelector(".ShopItemHeaderTitle");

if (title) {
  console.log(title.textContent);
  // title.textContent = "New title";
}
```

Prefer `textContent` for plain text. Only use `innerHTML` when HTML insertion is necessary and the content is trusted and safely constructed.

## Classes

```js
const element = document.querySelector(".ShopBody");

if (element) {
  element.classList.add("custom-theme");
  element.classList.remove("old-theme");
  element.classList.toggle("compact");
}
```

## Creating an element

```js
const label = document.createElement("span");
label.className = "custom-label";
label.textContent = "Example";
```

Append only to a container you have verified:

```js
const container = document.querySelector(".ShopItem");

if (container && !container.querySelector(".custom-label")) {
  container.appendChild(label);
}
```

## Common events

- `click`
- `keydown`
- `keyup`
- `input`
- `change`
- `pointerdown`
- `pointerup`
- `mouseenter`
- `mouseleave`

## Safety and compatibility

- A selector returning `null` means no matching element was found at that moment.
- Page elements may be recreated during navigation or when a menu opens.
- Do not assume class names are stable public APIs.
- Do not attempt to bypass purchases, authentication, anti-cheat, or server-side controls.
- Changing text or CSS locally does not change authoritative game data.
