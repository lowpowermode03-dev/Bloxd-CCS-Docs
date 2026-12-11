// Browser-side inspection example only.
// Run only in an environment where the page DOM is accessible.

const selectors = [
  ".ShopBody",
  ".ShopItems",
  ".ShopItem",
  ".ShopItemHeaderTitle",
  ".ShopItemNoInputCost",
  ".ShopPixelImage"
];

for (const selector of selectors) {
  console.log(`${selector}:`, document.querySelectorAll(selector).length);
}
