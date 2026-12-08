const mondayContainer = document.querySelector('.monday-container');
const tuesdayContainer = document.querySelector('.tuesday-container');
const wednesdayContainer = document.querySelector('.wednesday-container');
const thursdayContainer = document.querySelector('.thursday-container');
const fridayContainer = document.querySelector('.friday-container');
const saturdayContainer = document.querySelector('.saturday-container');
const sundayContainer = document.querySelector('.sunday-container');

const mondayLink = document.querySelector('.monday-link');
const tuesdayLink = document.querySelector('.tuesday-link');
const wednesdayLink = document.querySelector('.wednesday-link');
const thursdayLink = document.querySelector('.thursday-link');
const fridayLink = document.querySelector('.friday-link');
const saturdayLink = document.querySelector('.saturday-link');
const sundayLink = document.querySelector('.sunday-link');

let visibleDay = "monday";

mondayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'block';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'none';
    visibleDay = 'monday';
});

tuesdayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'block';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'none';
    visibleDay = 'tuesday';
});

wednesdayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'block';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'none';
    visibleDay = 'wednesday';
});

thursdayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'block';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'none';
    visibleDay = 'thursday';
});

fridayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'block';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'none';
    visibleDay = 'friday';
});

saturdayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'block';
    sundayContainer.style.display = 'none';
    visibleDay = 'saturday';
});

sundayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'block';
    visibleDay = 'sunday';
});

const todoItems = document.querySelectorAll('.todo-item');
// this code is only needed only when initial tasks are present
todoItems.forEach(item => { // add this functionability to newly created items
    item.addEventListener('click', (e) => {
        e.preventDefault();

        if (item.classList.contains('completed')) {
            item.remove();
        } else {
            item.classList.add('completed');
        }
    });
});

const addTaskBtn = document.querySelector('.create-task-btn');

const addTask = (list) => {
    const taskInput = document.querySelector('.task-input');
    const taskText = taskInput.value.trim();
    if (taskText) {
        const newTask = document.createElement('a');
        newTask.href = '#';
        newTask.classList.add('todo-item');
        newTask.textContent = taskText;
        newTask.addEventListener('click', (e) => {
            e.preventDefault();

            if (newTask.classList.contains('completed')) {
                newTask.remove();
            } else {
                newTask.classList.add('completed');
            }
        });
        list.appendChild(newTask);
        taskInput.value = '';
    }
};

addTaskBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (visibleDay === null) {
        alert('Please select a day first.');
        return;
    } else if (visibleDay === 'monday') {
        const mondayList = document.querySelector('.monday-container .todo-list');
        addTask(mondayList);
    } else if (visibleDay === 'tuesday') {
        const tuesdayList = document.querySelector('.tuesday-container .todo-list');
        addTask(tuesdayList);
    } else if (visibleDay === 'wednesday') {
        const wednesdayList = document.querySelector('.wednesday-container .todo-list');
        addTask(wednesdayList);
    } else if (visibleDay === 'thursday') {
        const thursdayList = document.querySelector('.thursday-container .todo-list');
        addTask(thursdayList);
    } else if (visibleDay === 'friday') {
        const fridayList = document.querySelector('.friday-container .todo-list');
        addTask(fridayList);
    } else if (visibleDay === 'saturday') {
        const saturdayList = document.querySelector('.saturday-container .todo-list');
        addTask(saturdayList);
    } else if (visibleDay === 'sunday') {
        const sundayList = document.querySelector('.sunday-container .todo-list');
        addTask(sundayList);
    }
});