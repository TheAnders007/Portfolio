const projectsNav = document.getElementById("projects-nav");
const projectsMenu = document.getElementById("projects-menu")

projectsNav.addEventListener("click", () => {
    projectsMenu.classList.toggle("hidden")
})