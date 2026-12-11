// Browser-side inspection example only.
// Logs visible text and class names; it does not purchase anything.

document.querySelectorAll(".ShopItem").forEach((item, index) => {
  const title = item.querySelector(".ShopItemHeaderTitle");
  const description = item.querySelector(".ShopItemHeaderDescription");
  const cost = item.querySelector(".ShopItemNoInputCost");

  console.log({
    index,
    classes: item.className,
    title: title?.textContent.trim() ?? "",
    description: description?.textContent.trim() ?? "",
    cost: cost?.textContent.trim() ?? ""
  });
});
