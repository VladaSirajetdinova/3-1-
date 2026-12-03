const btnCreateList = document.getElementById("btn-create-list");
const desk = document.getElementById("desk");
const btnClearDesk = document.getElementById("btn-clear-desk");
const inputListName = document.getElementById("list-name");

let emptyListCount = 0;

btnCreateList.addEventListener("click", function () {
    let list = document.createElement("div");
    let listName = inputListName.value.trim();

    if (listName === "") {
        emptyListCount++;
        listName = "Новый список " + emptyListCount;
    }

    list.classList.add("list");

    let title = document.createElement("h2");
    title.textContent = listName;
    list.append(title);

    let editIcon = document.createElement("img");
    editIcon.setAttribute("src", "img/pencil.svg");
    editIcon.setAttribute("alt", "редактировать название списка");
    editIcon.setAttribute("width", "30px");
    title.after(editIcon);

    desk.append(list);
    inputListName.value = "";
});

btnClearDesk.addEventListener("click", function () {
    desk.innerHTML = "";
    emptyListCount = 0;
});
