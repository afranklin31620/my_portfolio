const back_btn = document.getElementById("prev_btn")
const next_btn = document.getElementById("next_btn")
let project_items = document.getElementById("project_list").querySelector("ul")
let project_idx = 0;
let home_section = document.getElementById("intro")
let about_me_section = document.getElementById("about_me")
let project_section = document.getElementById("projects")
let contact_section = document.getElementById("contact_list")
let sections = [home_section, about_me_section, project_section, contact_section]
let header_items = Array.from(document.getElementsByClassName("header_item"));
header_items.forEach((element, index) => {
    element.addEventListener('click', () => {
        scrollToElement(sections[index]);
    });
});
function scrollToElement(element) {
    element.scrollIntoView(
        { behavior: "smooth" }
    )
}
displayCurrentProject()
back_btn.addEventListener("click", function (event) {
    if (project_idx - 1 < 0) {
        return
    }
    else {
        project_items.children[project_idx].style.display = "none";

        project_idx--;
    }
    console.log(project_idx)
    displayCurrentProject()
})
next_btn.addEventListener("click", function (event) {
    if (project_idx + 1 >= project_items.childElementCount) {
        return
    }
    else {
        project_items.children[project_idx].style.display = "none";

        project_idx++;
    }
    console.log(project_idx)
    displayCurrentProject()
})

function displayCurrentProject() {
    project_items.children[project_idx].style.display = "block";
}



