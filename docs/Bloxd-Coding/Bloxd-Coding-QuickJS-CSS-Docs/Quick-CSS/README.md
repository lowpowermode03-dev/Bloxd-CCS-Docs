# Quick CSS

CSS controls presentation. It does not change game-server state or authorize game actions.

## Selectors

```css
/* Class selector */
.ShopItem {
  border-radius: 8px;
}

/* ID selector */
#shop {
  width: 100%;
}

/* Element selector */
button {
  cursor: pointer;
}

/* Descendant selector */
.ShopItem .ShopItemHeaderTitle {
  font-weight: 700;
}

/* Hover state */
.ShopItem:hover {
  filter: brightness(1.08);
}
```

## Box model

```css
.example {
  width: 240px;
  padding: 12px;
  border: 1px solid #444;
  margin: 8px;
  box-sizing: border-box;
}
```

## Flexbox

```css
.ShopItems {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
```

## Grid

```css
.ShopItems {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
}
```

## Responsive rules

```css
@media (max-width: 600px) {
  .ShopItems {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
```

## Custom properties

```css
:root {
  --shop-bg: #171717;
  --shop-card: #252525;
  --shop-accent: #42b7ff;
}

.ShopBody {
  background: var(--shop-bg);
}

.ShopItem {
  background: var(--shop-card);
}

.ShopItem:hover {
  outline: 1px solid var(--shop-accent);
}
```

## Positioning and stacking

```css
.example {
  position: relative;
  z-index: 1;
}

.overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
}
```

Use high `z-index` values carefully; stacking contexts can affect the result.
