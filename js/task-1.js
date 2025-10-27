const categoriesEl = document.querySelector("#categories");
const categoriesItems = categoriesEl.querySelectorAll(".item");
console.log(`Number of categories:${categoriesItems.length}`);
categoriesItems.forEach(item => {
    const title = item.querySelector("h2").textContent;
    const elementCount = item.querySelectorAll("ul li").length;
    console.log(`Category ${title}`);
    console.log(`Elements ${elementCount}`);
});

 