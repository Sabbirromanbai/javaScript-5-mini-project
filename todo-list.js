
const input = document.getElementById('taskInput');
const button = document.getElementById('addBtn');
const list = document.getElementById('list');

button.addEventListener('click',function(){
    const task = input.value;
    const li = document.createElement('li');
    li.textContent = task;
    list.appendChild(li);
    input.value = "";
});