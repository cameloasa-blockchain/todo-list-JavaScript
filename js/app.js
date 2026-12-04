// DOM Elements
const form = document.querySelector('#task-form');
const taskInput = document.querySelector('#task-input');
const taskFilter = document.querySelector('#task-filter');
const todoList = document.querySelector('#task-list');
const submitBtnText = document.querySelector('#submit-btn-text');
const cancelBtn = document.querySelector('#cancel-btn');

let editTask = null;

// Initialize app
function initApp() {}

//functions
function handleAddTask(e){
    // Prevent the default form submission
    e.preventDefault();
    // declare const task
    const task = taskInput.value.trim()
    // if - Validate task input
    if(task.length > 0){
        //call function handle task item
        handleTaskItem(task)
        //clear input value 
        taskInput.value = ''
    }
}

// handle task-item
function handleTaskItem(task){
    // Create a li element
    const li = document.createElement('li');

    // Add task span
    const span = document.createElement('span')

    //add text to span
    span.textContent = task

    // appent span to li
    li.appendChild(span)

    // Create a div for task buttons
    const actions = document.createElement('div');
    actions.classList.add('task-actions');

    // append div to li
    li.appendChild(actions)

    const completeBtn = createActionButton('btn-complete','checkmark-circle-outline')
    const editBtn = createActionButton('btn-edit','create-outline')
    const deleteBtn = createActionButton('btn-delete','trash-outline')

    actions.appendChild(completeBtn)
    actions.appendChild(editBtn)
    actions.appendChild(deleteBtn)

    // Add event listener to the actions container
    actions.addEventListener('click', handleClick);
    /*
    //create buttons
    //complete
    const completeBtn = document.createElement('button')
    completeBtn.type = 'button';
    //add class css
    completeBtn.classList.add('btn-complete');
    // add ion-icon to button
    const completeIcon = document.createElement('ion-icon')
    // set attribute 
    completeIcon.setAttribute('name', 'checkmark-circle-outline');
    // add icon to comple btn
    completeBtn.appendChild(completeIcon)
    // Append li to ul

    // append complete buton to div(actions)
    actions.appendChild(completeBtn)

    //edit
    const editBtn = document.createElement('button')
    editBtn.type = 'button';
    //add class css
    editBtn.classList.add('btn-edit');
    // add ion-icon to button
    const editIcon = document.createElement('ion-icon')
    editIcon.setAttribute('name', 'create-outline');
    // add icon to comple btn
    editBtn.appendChild(editIcon)
    // Append li to ul

    // append complete buton to div(actions)
    actions.appendChild(editBtn)


    //delete
    const deleteBtn = document.createElement('button')
    deleteBtn.type = 'button';
    //add class css
    deleteBtn.classList.add('btn-delete');
    // add ion-icon to button
    const deleteIcon = document.createElement('ion-icon')
    deleteIcon.setAttribute('name', 'trash-outline');
    // add icon to comple btn
    deleteBtn.appendChild(deleteIcon)
    // Append li to ul

    // append complete buton to div(actions)
    actions.appendChild(deleteBtn)
    */


    todoList.appendChild(li)
}

//reusable createActionButton
function createActionButton(className, iconName) {
    // Create button
    const button = document.createElement('button')
    // Set button type
    button.type = 'button'
    // Add CSS class
    button.classList.add(className)
    // Create icon
    const icon = document.createElement('ion-icon')
    // Set icon name
    icon.setAttribute('name', iconName)
    // Append icon to button
    button.appendChild(icon)

    return button;
}

//click functions
function handleClick(e){
    console.log(e)

    const completeBtn = e.target.closest('.btn-complete')
    const editBtn = e.target.closest('.btn-edit')
    const deleteBtn = e.target.closest('.btn-delete')

    if(completeBtn){
        console.log('Complete btn clicked')
        completeBtn.parentElement.parentElement.classList.toggle('completed')
    }
    else if(editBtn){
        
        editTask = editBtn.parentElement.parentElement;

        taskInput.value = editTask.firstElementChild.textContent;

        editTask.classList.remove('completed');

        submitBtnText.textContent = 'Update task';
        cancelBtn.hidden = false;
        
    }else if
        (deleteBtn){
            console.log('Delete btn clicked')
            deleteBtn.parentElement.parentElement.remove()
        }
        

}


// Wait for the HTML document to be parsed
document.addEventListener('DOMContentLoaded', initApp);
form.addEventListener('submit', handleAddTask)
