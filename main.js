let input = document.getElementById('inp');
let addBtn = document.getElementById('add');
let list = document.getElementById('list');
let emptyMsg = document.getElementById('empty');

// Add task when button is clicked
addBtn.onclick = function() {
    // Get the text from input
    let taskText = input.value;
    
    // Don't add empty tasks
    if (taskText === '') {
        alert('Please write something!');
        return;
    }
    
    // Create new list item
    let newItem = document.createElement('li');
    newItem.className = 'item';
    
    // Create the task text
    let taskSpan = document.createElement('span');
    taskSpan.textContent = taskText;
    
    // Create delete button
    let deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'x';
    
    // Create done button
    let doneBtn = document.createElement('button');
    doneBtn.textContent = '✓';
    
    // Add everything to the list item
    newItem.appendChild(taskSpan);
    newItem.appendChild(doneBtn);
    newItem.appendChild(deleteBtn);
    
    // Add the new item to the list
    list.appendChild(newItem);
    
    // Clear the input
    input.value = '';
    
    // Hide empty message
    emptyMsg.style.display = 'none';
    
    // Mark task as done when done button is clicked
    doneBtn.onclick = function() {
        newItem.classList.toggle('done');
    }
    
    // Delete task when delete button is clicked
    deleteBtn.onclick = function() {
        list.removeChild(newItem);
        
        // Show empty message if no tasks left
        if (list.children.length === 0) {
            emptyMsg.style.display = 'block';
        }
    }
}

// Also add task when Enter key is pressed
input.onkeypress = function(event) {
    if (event.key === 'Enter') {
        addBtn.onclick();
    }
}
