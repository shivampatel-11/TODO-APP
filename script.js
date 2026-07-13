const addBtn = document.getElementById('add-btn')
const todoInput = document.getElementById('todo-input')
const todoItemsContainers = document.getElementById('todo-items-containers')


addBtn.addEventListener('click', () => {
    const value = todoInput.value
    console.log('User Entered :',value);


    const li = document.createElement('li')
    li.innerText = value
    
    
    const delButton = document.createElement('button');
    delButton.innerText = "X";
    delButton.addEventListener('click', function(){
        li.remove()
    })
    li.appendChild(delButton)
    
    
    todoItemsContainers.appendChild(li);
    todoInput.value=''
});

