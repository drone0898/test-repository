document.getElementById('toggle-btn').addEventListener('click', function () {
    document.body.classList.toggle('dark');
});

// Counter feature
let count = 0;
const display = document.getElementById('count-display');

document.getElementById('increment-btn').addEventListener('click', function () {
    count++;
    display.innerText = 'Count: ' + count;
});

document.getElementById('decrement-btn').addEventListener('click', function () {
    count--;
    // BUG: no lower bound check — count goes negative
    display.innerText = 'Count: ' + count;
});

document.getElementById('reset-btn').addEventListener('click', function () {
    // BUG: resets display text but doesn't reset the count variable
    display.innerText = 'Count: 0';
});
