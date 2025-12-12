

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
let conditonIndex =-1
// crate new todo 
form.addEventListener("submit",(e)=>{
    e.preventDefault()
    let text = userData.value
    if(conditonIndex === -1){
        let newTodo = createElement(text)
       TodoList.append(newTodo)
    }else{
        
      let li =  TodoList.children[conditonIndex]
      li.querySelector(".todo_text").innerText =text;
      conditonIndex=-1
    }
    form.reset()
})
// delete todo
TodoList.addEventListener("click",(e)=>{
    let button_div = e.target
    if(button_div.innerText == "Delete"){
        let button_div_parent = button_div.parentNode
        button_div_parent.parentNode.remove()

    }else if( button_div.innerText == "Edit"){
           let li = button_div.closest("li")
           let spanText =li.querySelector(".todo_text").innerText
           
          
           userData.value = spanText
           conditonIndex = Array.from(TodoList.children).indexOf(li) // make array from todonodelist
           console.log(conditonIndex)
    }
})

