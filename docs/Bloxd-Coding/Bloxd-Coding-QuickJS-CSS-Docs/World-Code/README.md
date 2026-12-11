# Bloxd World Code — Separate Runtime

Bloxd World Code is a game-world scripting environment. It is separate from browser JavaScript used for DOM inspection and from CSS.

A basic callback-style example:

```js
onPlayerJoin = (playerId) => {
  api.sendMessage(playerId, "Welcome!");
};

tick = () => {
  // Called during world ticks.
};
```

Use the current official Bloxd API documentation to verify available methods, arguments, and callback names before relying on them.

## Do not mix environments

| Browser Quick JS | Bloxd World Code |
|---|---|
| `document.querySelector()` | Not a general World Code API |
| `window` | Not a general World Code API |
| CSS selectors | Not used to style the world |
| DOM events | World callbacks and game API |
| Browser page elements | In-world entities, players, blocks, and game state |

Do not copy browser DOM examples into the World Code editor and expect them to work.
