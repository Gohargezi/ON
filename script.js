const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");


// باز و بسته کردن منوی موبایل
menuToggle.addEventListener("click", () => {
    menu.classList.toggle("active");
});


// بستن منو بعد از کلیک روی لینک
document.querySelectorAll(".menu a").forEach(link => {

    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });

});


// بستن منو با کلیک بیرون از آن
document.addEventListener("click", (event) => {

    if (
        !menu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        menu.classList.remove("active");
    }

});