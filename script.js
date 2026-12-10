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

const mondayList = document.querySelector('.monday-container .todo-list');
const tuesdayList = document.querySelector('.tuesday-container .todo-list');
const wednesdayList = document.querySelector('.wednesday-container .todo-list');
const thursdayList = document.querySelector('.thursday-container .todo-list');
const fridayList = document.querySelector('.friday-container .todo-list');
const saturdayList = document.querySelector('.saturday-container .todo-list');
const sundayList = document.querySelector('.sunday-container .todo-list');

const todoLists = document.querySelectorAll('.todo-list');
const noTasksMessages = document.querySelectorAll('.no-tasks');

let visibleDay = "monday";

const itemVisibilityCheck = (list, index) => {
        if (list.children.length === 0) {
        todoLists[index].style.display = 'none';
        noTasksMessages[index].style.display = 'block';
    } else {
        todoLists[index].style.display = 'flex';
        noTasksMessages[index].style.display = 'none';
    }
}

mondayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'block';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'none';
    visibleDay = 'monday';
    itemVisibilityCheck(mondayList, 0);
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
    itemVisibilityCheck(tuesdayList, 1);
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
    itemVisibilityCheck(wednesdayList, 2);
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
    itemVisibilityCheck(thursdayList, 3);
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
    itemVisibilityCheck(fridayList, 4);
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
    itemVisibilityCheck(saturdayList, 5);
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
    itemVisibilityCheck(sundayList, 6);
});

const todoItems = document.querySelectorAll('.todo-item');
// this code is only needed when initial tasks are present
todoItems.forEach(item => {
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
    itemVisibilityCheck(list, 0); // program needs to know which "no tasks" tag to show (maybe make assosiations with the lists and numbers)
};

addTaskBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (visibleDay === null) {
        alert('Please select a day first.');
        return;
    } else if (visibleDay === 'monday') {
        addTask(mondayList);
    } else if (visibleDay === 'tuesday') {
        addTask(tuesdayList);
    } else if (visibleDay === 'wednesday') {
        addTask(wednesdayList);
    } else if (visibleDay === 'thursday') {
        addTask(thursdayList);
    } else if (visibleDay === 'friday') {
        addTask(fridayList);
    } else if (visibleDay === 'saturday') {
        addTask(saturdayList);
    } else if (visibleDay === 'sunday') {
        addTask(sundayList);
    }
});