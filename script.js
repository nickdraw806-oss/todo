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

mondayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'block';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'none';
});

tuesdayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'block';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'none';
});

wednesdayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'block';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'none';
});

thursdayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'block';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'none';
});

fridayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'block';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'none';
});

saturdayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'block';
    sundayContainer.style.display = 'none';
});

sundayLink.addEventListener('click', () => {
    mondayContainer.style.display = 'none';
    tuesdayContainer.style.display = 'none';
    wednesdayContainer.style.display = 'none';
    thursdayContainer.style.display = 'none';
    fridayContainer.style.display = 'none';
    saturdayContainer.style.display = 'none';
    sundayContainer.style.display = 'block';
});

const todoItems = document.querySelectorAll('.todo-item');
todoItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        item.classList.toggle('completed');
    });
});