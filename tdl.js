const addbtn = document.querySelector(".input button");
const input = document.getElementById("input");
const todolist = document.querySelector(".todolist");

window.addEventListener("DOMContentLoaded",loadtodo);

function loadtodo() {
    let todos = gettodo();
    todos.forEach(todo => addtodom(todo));
};

function gettodo() {
    return JSON.parse(localStorage.getItem("todos")) || [];
};

addbtn.addEventListener("click", () => {
    if(input.value === "") return;
    
    const text = input.value.trim();

    if(editmode) {
        let oldtext = tobeingEdited.querySelector(".text").textContent;

        tobeingEdited.querySelector(".text").textContent = text;
        updatetodo(oldtext,text);

        editmode = false;
        tobeingEdited = null;
        addbtn.textContent = "Add";

    } else {
        addtodom(text);
        savetodo(text);
    }

    input.value = "";
});

function addtodom(text) {
    let newtodoitem = document.createElement("div");
    newtodoitem.classList = "todoitems";

    newtodoitem.innerHTML = `
        <div class="text">${text}</div>
            <div class="buttons">
                <button class="edit">Edit</button>
                <button class="remove">Remove</button>
            </div>
    `

    todolist.appendChild(newtodoitem);
};

function savetodo(text) {
    let todos = gettodo();
    todos.push(text);
    localStorage.setItem("todos",JSON.stringify(todos));
};

todolist.addEventListener("click",(e) => {
    const todoitem = e.target.closest(".todoitems");
    if(!todoitem) return;

    const textdiv = todoitem.querySelector(".text");

    if(e.target.classList.contains("text")) {
        let isexpand = textdiv.dataset.expanded === "true";

        if(!isexpand) {
            textdiv.style.overflow = "visible"; 
            textdiv.style.whiteSpace = "normal";
            textdiv.dataset.expanded = "true";
        } else {
            textdiv.style.overflow = "hidden"; 
            textdiv.style.whiteSpace = "nowrap";
            textdiv.dataset.expanded = "false";
        }
    }

    if(e.target.classList.contains("remove")) {
        removetodo(textdiv.textContent);
        todoitem.remove();
    }

    if(e.target.classList.contains("edit")) {
        editmode = true;
        tobeingEdited = todoitem;
        input.value = textdiv.textContent;
        input.focus();
        addbtn.textContent = "Update";

    }
});

function removetodo(text) {
    let todos = gettodo();
    todos = todos.filter(todo => todo !== text);
    localStorage.setItem("todos",JSON.stringify(todos));
};

function updatetodo(oldtext,text) {
    let todos = gettodo();
    let index = todos.indexOf(oldtext);
    if(index !== -1) {
        todos[index] = text;
        localStorage.setItem("todos",JSON.stringify(todos));
    }
};