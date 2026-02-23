const todoList = document.querySelector(".input");
const addBtn = document.querySelector(".add");
const list = document.querySelector(".list");

addBtn.addEventListener("click", () => {
  // console.log(todoList.value,"JSJJS")
  if (todoList.value.length > 0) {
    list.insertAdjacentHTML("beforeend", `<li>${todoList.value}</li>`);
    todoList.value = "";
  }
});