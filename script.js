

// !!! READ ME !!!
// This code is a mess, I do not really want to keep everything tidy and up to a standart.
// Why? Cuss i wanna do my game project more than this todo list
// AI was used in the making of this app, but mostly to explain bugs, errors,
// possible ways to solve mentioned problems, and in writing of repetetive lines of code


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

const trashVisibilityCheck = (list) => {
    const container = list.parentElement;
    const bin = container.querySelector('.trash-bin');
    const hr = container.querySelector('.trash-bin-hr');
    const hasItems = bin.children.length > 0;
    bin.style.display = hasItems ? 'flex' : 'none';
    hr.style.display = hasItems ? 'block' : 'none';
};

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
    trashVisibilityCheck(mondayList);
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
    trashVisibilityCheck(tuesdayList);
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
    trashVisibilityCheck(wednesdayList);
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
    trashVisibilityCheck(thursdayList);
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
    trashVisibilityCheck(fridayList);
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
    trashVisibilityCheck(saturdayList);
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
    trashVisibilityCheck(sundayList);
});

[mondayList, tuesdayList, wednesdayList, thursdayList, fridayList, saturdayList, sundayList]
    .forEach(trashVisibilityCheck);

const addTaskBtn = document.querySelector('.create-task-btn');

const addTask = (list) => {
    const taskInput = document.querySelector('.task-input');
    const taskText = taskInput.value.trim();
    const currentDayIndex = Object.keys(noTasksAssosiations).find(key => noTasksAssosiations[key] === visibleDay);

    const trashBin = list.parentElement.querySelector('.trash-bin');

    if (taskText) {
        const newTask = document.createElement('div');
        newTask.classList.add('todo-item-container');

        const taskTextElement = document.createElement('a');
        taskTextElement.classList.add('todo-item');
        taskTextElement.textContent = taskText;
        newTask.appendChild(taskTextElement);

        const editBtn = document.createElement('a');
        editBtn.classList.add('edit-item');
        editBtn.innerHTML = '&#x270E;';
        newTask.appendChild(editBtn);

        editBtn.addEventListener('click', (e) => {
            e.preventDefault();

            if (taskTextElement.classList.contains('completed')) {
                newTask.remove();
                trashVisibilityCheck(list);
            } else {
                const newTaskText = prompt('Edit task:', taskTextElement.textContent);
                if (newTaskText !== null && newTaskText.trim() !== '') {
                    taskTextElement.textContent = newTaskText.trim();
                } else if (newTaskText !== null) {
                    alert('Task text cannot be empty.');
                }
            }
        });

        taskTextElement.addEventListener('click', (e) => {
            e.preventDefault();
            let isCompleted;
            if (taskTextElement.classList.contains('completed')) {
                taskTextElement.classList.remove('completed');
                isCompleted = false;
            } else {
                taskTextElement.classList.add('completed');
                isCompleted = true;
            }

            editBtn.classList.toggle('edit-item', !isCompleted);
            editBtn.classList.toggle('delete-item', isCompleted);

            editBtn.innerHTML = isCompleted ? '&#10005;' : '&#x270E;';

            if (isCompleted) {
                trashBin.appendChild(newTask);
            } else {
                list.appendChild(newTask);
            }

            noTasksVisibilityCheck(list, currentDayIndex);
            trashVisibilityCheck(list);
        });

        list.appendChild(newTask);
        taskInput.value = '';
    }
    noTasksVisibilityCheck(list, currentDayIndex);
    trashVisibilityCheck(list);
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