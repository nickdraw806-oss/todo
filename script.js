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


const noTasksVisibilityCheck = (list, index) => {
    if (list.children.length === 0) {
        todoLists[index].style.display = 'none';
        noTasksMessages[index].style.display = 'block';
    } else {
        todoLists[index].style.display = 'flex';
        noTasksMessages[index].style.display = 'none';
    }
}

const noTasksAssosiations = {
    0: 'monday',
    1: 'tuesday',
    2: 'wednesday',
    3: 'thursday',
    4: 'friday',
    5: 'saturday',
    6: 'sunday'
};

let visibleDay = "monday";

const setVisibleDay = (day) => {
    visibleDay = noTasksAssosiations[day];
    return visibleDay;
}

mondayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'block';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'none';
    visibleDay = setVisibleDay(0);
    noTasksVisibilityCheck(mondayList, 0);
});

tuesdayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'block';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'none';
    visibleDay = setVisibleDay(1);
    noTasksVisibilityCheck(tuesdayList, 1);
});

wednesdayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'block';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'none';
    visibleDay = setVisibleDay(2);
    noTasksVisibilityCheck(wednesdayList, 2);
});

thursdayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'block';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'none';
    visibleDay = setVisibleDay(3);
    noTasksVisibilityCheck(thursdayList, 3);
});

fridayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'block';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'none';
    visibleDay = setVisibleDay(4);
    noTasksVisibilityCheck(fridayList, 4);
});

saturdayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'block';
    sundayContainer.style.display = 'none';
    visibleDay = setVisibleDay(5);
    noTasksVisibilityCheck(saturdayList, 5);
});

sundayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'block';
    visibleDay = setVisibleDay(6);
    noTasksVisibilityCheck(sundayList, 6);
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
    const currentDayIndex = Object.keys(noTasksAssosiations).find(key => noTasksAssosiations[key] === visibleDay);
    if (taskText) {
        const newTask = document.createElement('div');
        newTask.classList.add('todo-item-container');

        const taskTextElement = document.createElement('a');
        taskTextElement.classList.add('todo-item');
        taskTextElement.textContent = taskText;
        newTask.appendChild(taskTextElement);

        const editBtn = document.createElement('a');
        editBtn.classList.add('edit-item');
        editBtn.innerHTML = '&#x270E';
        newTask.appendChild(editBtn);

        taskTextElement.addEventListener('click', (e) => {
            e.preventDefault();

            if (taskTextElement.classList.contains('completed')) {
                taskTextElement.classList.remove('completed');
                editBtn.classList.remove('delete-item');
                editBtn.removeEventListener('click', () => { });
                editBtn.classList.add('edit-item');
                editBtn.innerHTML = "&#x270E"
                editBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const newTaskText = prompt('Edit task:', taskTextElement.textContent);
                    if (newTaskText !== null && newTaskText.trim() !== '') {
                        taskTextElement.textContent = newTaskText;
                    } else {
                        alert('Task text cannot be empty.');
                    }
                });
            } else {
                taskTextElement.classList.add('completed');
                editBtn.classList.remove('edit-item');
                editBtn.removeEventListener('click', () => { });
                editBtn.classList.add('delete-item');
                editBtn.innerHTML = "&#10005"

                editBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    newTask.remove();
                    if (list.children.length === 0) {
                        noTasksVisibilityCheck(list, currentDayIndex);
                    }
                })
            }

        });



        list.appendChild(newTask);
        taskInput.value = '';
    }
    noTasksVisibilityCheck(list, currentDayIndex);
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