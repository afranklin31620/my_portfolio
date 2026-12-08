const back_btn = document.getElementById("prev_btn")
const next_btn = document.getElementById("next_btn")
let project_items = document.getElementById("project_list").querySelector("ul")
console.log(project_items.childElementCount)
let project_idx = 0;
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
