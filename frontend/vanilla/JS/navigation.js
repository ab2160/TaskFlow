const hamburger = document.querySelector(".hamburger");
const navigation = document.querySelector(".navigation-links");
hamburger.addEventListener("click", () => {
    navigation.classList.toggle("open");
});