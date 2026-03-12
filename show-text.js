const input = document.getElementById('textInput');
const button = document.getElementById('showBtn');
const result = document.getElementById('Result');

button.addEventListener('click', function(){
    const text = input.value;
    result.textContent = text;
});