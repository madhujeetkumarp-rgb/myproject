const inputBox =document.getElementById("inputBox");
const addBtn =document.getElementById("addBtn");
const todoList =document.getElementById("todoList");

let editTodo = null;

const createTodo = (text) =>{
    const li = document.createElement("li");
    const p = document.createElement("p");
    p.textContent = text;
    li.appendChild(p);

    const editBtn = document.createElement("button");
    editBtn.innerText="Edit";
    editBtn.classList.add("Btn","editBtn");
    li.appendChild(editBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText="Remove";
    deleteBtn.classList.add("Btn","deleteBtn");
    li.appendChild(deleteBtn);

    todoList.appendChild(li);
}

const addTodo = () =>{
    const inputText = inputBox.value.trim();
    if(inputText.length<=0){
        alert("you must write some thing in to do");
        return false;
    }

    if(addBtn.value === "Edit"){
        editTodo.target.previousElementSibling.textContent = inputText;
        addBtn.value="Add";
        updateLocalTodos();
    }
    else{
        createTodo(inputText);
        saveLocalTodos(inputText);
    }
    inputBox.value="";
}

const updateTodo =(e) =>{
    if(e.target.tagName === "P"){
        e.target.classList.toggle("completed");
    }
    if(e.target.classList.contains("deleteBtn")){
        if(addBtn.value==="Edit" && editTodo.target.parentElement===e.target.parentElement){
            addBtn.value="Add";
            inputBox.value="";
        }
        todoList.removeChild(e.target.parentElement);
        updateLocalTodos();
    }
    if(e.target.classList.contains("editBtn")){
        inputBox.value=e.target.previousElementSibling.textContent;
        inputBox.focus();
        addBtn.value="Edit";
        editTodo = e;
    }
    saveDone();
}

const saveLocalTodos = (todo) =>{
    let todos;
    if(localStorage.getItem("todos")=== null){
        todos = [];
    }else{
        todos = JSON.parse(localStorage.getItem("todos"));
    }
    todos.push(todo);
    localStorage.setItem("todos",JSON.stringify(todos));
}

const updateLocalTodos = () =>{
    const todos = [...todoList.querySelectorAll("p")].map(p => p.textContent);
    localStorage.setItem("todos",JSON.stringify(todos));
}

const saveDone = () =>{
    const done = [...todoList.querySelectorAll("p")].map(p => p.classList.contains("completed"));
    localStorage.setItem("done",JSON.stringify(done));
}

const getLocalTodos = () =>{
    let todos;
    if(localStorage.getItem("todos")=== null){
        todos = [];
    }else{
        todos = JSON.parse(localStorage.getItem("todos"));
    }
    todos.forEach(createTodo);

    const done = JSON.parse(localStorage.getItem("done")) || [];
    todoList.querySelectorAll("p").forEach((p,i) =>{
        if(done[i]) p.classList.add("completed");
    });
}

document.addEventListener("DOMContentLoaded",getLocalTodos);
addBtn.addEventListener("click",addTodo);
todoList.addEventListener("click",updateTodo);
inputBox.addEventListener("keydown",(e) =>{
    if(e.key === "Enter") addTodo();
});