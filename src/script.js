

// <li class="todo_item">
//     <span class="todo_text">Hello banglaDesh</span>
//     <div class="todo_actions">
//     <button class="edit_btn">Edit</button>
//     <button class="delete_btn">Delete</button>
//     </div>
// </li>

let createElement = (userInput)=>{
    //li tag
    let todoElement = document.createElement("li")
    todoElement.classList.add("todo_item")
    // div tag
     let divTag = document.createElement("div")
      divTag.classList.add("todo_actions")
    //span tag
    let spanTag = document.createElement("span")
    spanTag.classList.add("todo_text")
    spanTag.append(userInput)
   // edite button
    let editeButton = document.createElement("button")
    editeButton.classList.add("edit_btn")
    editeButton.append("Edit")
    // delete button
    let deleteButton = document.createElement("button")
    deleteButton.classList.add("delete_btn")
    deleteButton.append("Delete")
    /// append
    divTag.append(editeButton,deleteButton)
    todoElement.append(spanTag,divTag)

    return todoElement

}


let form = document.querySelector(".todo-form")
let userData = document.querySelector(".todo-input")
let TodoList = document.querySelector(".todo_lists")
// crate new todo 
form.addEventListener("submit",(e)=>{
    e.preventDefault()
    let text = userData.value 
    let newTodo = createElement(text)
    console.log(newTodo)
    TodoList.append(newTodo)
    form.reset()
})
// delete todo
TodoList.addEventListener("click",(e)=>{
    let button_div = e.target
    if(button_div.innerText == "Delete"){
        let button_div_parent = button_div.parentNode
        button_div_parent.parentNode.remove()

    }else if( button_div.innerText == "Edit"){
           let button_div_parent = button_div.parentNode
           let pre_edit_text =button_div_parent.previousSibling.innerText
           userData.value = pre_edit_text
    }
})

