const countEl = document.getElementById('count');
const decreaseBtn = document.getElementById('decrease');
const resetBtn = document.getElementById('reset');
const increasBtn = document.getElementById('increase');

let count = 0;

const updateCount = () => {
    countEl.textContent = count;

    if (count > 0){
        countEl.style.color = 'green';
    }else if (count < 0){
        countEl.style.color = 'red';
    }else {
        countEl.style.color = '#02020233';
    }
}

decreaseBtn.addEventListener('click',  ()=> {
    count--;
    updateCount();
})

increasBtn.addEventListener('click', () => {
    count++;
    updateCount();
})

resetBtn.addEventListener('click', () => {
    count = 0;
    updateCount();
})

updateCount();