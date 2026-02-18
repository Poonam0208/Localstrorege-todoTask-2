let cl = console.log;
const todoForm = document.getElementById('todoForm');
const todoItemControl = document.getElementById('todoItem');
const todoAddBtn = document.getElementById('todoAddBtn');
const todoUpdateBtn = document.getElementById('todoUpdateBtn');

if(localStorage.getItem('todoArr')){
    todoArr = JSON.parse(localStorage.getItem('todoArr'))
}else{
    todoArr = [

    ]
}

function snackbar(msg, iconValue){
    Swal.fire ({
        title : msg,
        icon  : iconValue,
        timer : 3000,

    })
}




function createList (arr){
    let result = `<ul class="list-group">`

    arr.forEach(ele=>{
        result += `
                       <li id="${ele.todoId}" class="list-group-item d-flex justify-content-between align-item-center">
                                <strong>${ele.todoItem}</strong>
                        
                        <div>
                            <i  onclick ="onEdit(this)" class="fa-solid fa-pen-to-square fa-2 text-primary role-button"></i>
                            <i  onclick ="onRemove(this)" class="fa-solid fa-trash-can fa-2 text-danger role-button"></i>
                        </div>
                        </li>
        
        
        `
    })
    result+= `</ul>`

    let TodoContainer = document.getElementById('TodoContainer')

    TodoContainer.innerHTML = result;
}
createList(todoArr)


function onTodoSubmit(eve){
    eve.preventDefault();

    let todoObj = {
        todoItem :todoItemControl.value,
        todoId : Date.now().toString()
    }
    todoForm.reset()

     
    todoArr.push(todoObj);
    localStorage.setItem('todoArr', JSON.stringify(todoArr))

    let li = document.createElement('li');
    li.id = todoObj.todoId
    li.className = `list-group-item d-flex justify-content-between align-item-center`

    li.innerHTML = `
                        <strong>${todoObj.todoItem}</strong>
                        
                        <div>
                            <i  onclick ="onEdit(this)" class="fa-solid fa-pen-to-square fa-2 text-primary role-button"></i>
                            <i  onclick ="onRemove(this)" class="fa-solid fa-trash-can fa-2 text-danger role-button"></i>
                        </div>
                    
    
    `
    let ul = document.querySelector('#TodoContainer ul')
    ul.append(li)

    snackbar(`The new Item ${todoObj.todoItem} added successfully !!!`, `success`)

}


function onRemove(ele){
    let REMOVE_ID = ele.closest('li').id
    let getConfirm = confirm(`Are you sure ,you want to remove the todoItem with id ${REMOVE_ID }`)


    if(getConfirm){
    let getIndex = todoArr.findIndex(t => t.todoId === REMOVE_ID)

    todoArr.splice(getIndex, 1)
    localStorage.setItem('todoArr', JSON.stringify(todoArr))
    ele.closest('li').remove()

    snackbar(`The Item ${REMOVE_ID} Remove Successfully !!!`, `success`);
    }
}

function onEdit (ele){
    let EDIT_ID = ele.closest('li').id
    localStorage.setItem('EDIT_ID', EDIT_ID)

    let EDIT_OBJ = todoArr.find(t => t.todoId === EDIT_ID)
    
    todoItemControl.value = EDIT_OBJ.todoItem
    todoAddBtn.classList.add('d-none')
    todoUpdateBtn.classList.remove('d-none');
   
}

function onTodoUpdated (){
    let UPDATE_ID = localStorage.getItem('EDIT_ID')
    // localStorage.removeItem('EDIT_ID')
    
    let UPDATE_OBJ = {
        todoItem : todoItemControl.value,
        todoId : UPDATE_ID
    }
    todoForm.reset()
    let getIndex = todoArr.findIndex(t=> t.todoId === UPDATE_ID)
    todoArr[getIndex] = UPDATE_OBJ
    localStorage.setItem('todoArr', JSON.stringify(todoArr))
    todoUpdateBtn.classList.add('d-none')
    todoAddBtn.classList.remove('d-none')

    let li = document.getElementById(UPDATE_ID ).firstElementChild
    // cl(li)
    li.innerText = UPDATE_OBJ.todoItem
    snackbar(`The Item ${UPDATE_ID} Updated Successfully !!!`, `success`);

}




todoForm.addEventListener('submit', onTodoSubmit)
todoUpdateBtn.addEventListener('click', onTodoUpdated)





















