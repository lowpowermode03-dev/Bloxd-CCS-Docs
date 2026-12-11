# Bloxd Shop UI Class Reference

This list is based on the class names supplied in the extraction summary. Descriptions are inferred from names and available context; they are not official API contracts.

| Class | Likely role |
|---|---|
| `ShopBody` | Main shop container |
| `ShopMenuBody` | Shop menu content |
| `ShopItemsWrapper` | Outer item-list wrapper |
| `ShopItemsInner` | Inner item-list container |
| `ShopItems` | Item collection |
| `ShopItem` | Individual item |
| `ShopItemLeft` | Left-side item content |
| `ShopItemRight` | Right-side item content |
| `ShopItemHeader` | Item heading container |
| `ShopItemHeaderTitle` | Item title |
| `ShopItemHeaderDescription` | Item description |
| `ShopItemInputsContainer` | Input controls container |
| `ShopItemNoInput` | Item layout without a user input |
| `ShopItemNoInputCanBuy` | Purchase-related state/container |
| `ShopItemNoInputCost` | Cost display |
| `ShopItemUserInput` | User-input container |
| `ShopItemUserInputDropdown` | Dropdown control |
| `ShopItemUserInputText` | Text input |
| `ShopItemUserInputTextWrapper` | Text-input wrapper |
| `ShopPixelImage` | Pixel-art image |
| `ShopKey` | Shop key-related element |
| `ShopOnBoughtInfo` | Purchase feedback information |
| `EverythingMenuBannerDivShop` | Shop banner |
| `LoadingProgressBar` | Loading progress track |
| `LoadingProgressBarFill` | Loading progress fill |
| `TouchHotbarHasShop` | Touch hotbar shop indicator |
| `WholeAppBackground` | Application background |
| `WholeAppWrapper` | Application wrapper |
| `WholeAppWrapperInner` | Inner application wrapper |
| `Crosshair` | Crosshair UI element |
| `fa-cart-shopping` | Cart icon class |
| `fa-crosshairs` | Crosshair icon class |

## Inspect all shop items

```js
document.querySelectorAll(".ShopItem").forEach((item, index) => {
  console.log({
    index,
    className: item.className,
    text: item.textContent.trim()
  });
});
```

## Inspect item titles and prices

```js
document.querySelectorAll(".ShopItem").forEach((item, index) => {
  const title = item.querySelector(".ShopItemHeaderTitle");
  const cost = item.querySelector(".ShopItemNoInputCost");

  console.log({
    index,
    title: title?.textContent.trim() ?? null,
    cost: cost?.textContent.trim() ?? null
  });
});
```

## Example visual styling

```css
.ShopItem {
  border-radius: 8px;
  transition: background-color 150ms ease;
}

.ShopItem:hover {
  background-color: rgba(255, 255, 255, 0.06);
}

.ShopItemHeaderTitle {
  font-weight: 700;
}

.ShopItemHeaderDescription {
  opacity: 0.75;
}

.ShopItemNoInputCost {
  font-weight: 700;
}
```

## Important

A class name does not prove how the element behaves. A visible price is not proof of a client-controlled purchase system. Actual purchases and inventory changes are controlled by the game's own logic and servers.
