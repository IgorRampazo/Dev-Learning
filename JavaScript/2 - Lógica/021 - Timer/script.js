let btnStart = document.querySelector('.b-start');
let btnStop = document.querySelector('.b-stop');
let btnEnd = document.querySelector('.b-restart');
let time = document.querySelector('.time');
let count = 0;
let timer = null;

const zeroToLeft = (value) => value < 10 ? `0${value}` : value;

function setTime() 
{
    count++;
    const hour = zeroToLeft(parseInt(count / 3600));
    const minute = zeroToLeft(Math.floor(count / 60) % 60);
    const second = zeroToLeft(count % 60);
    time.textContent = `${hour}:${minute}:${second}`;
}

btnStart.addEventListener('click', function() 
{
    btnStart.disabled = true;
    btnStop.disabled = false;
    timer = setInterval(setTime, 1000);
});

btnEnd.addEventListener('click', function() 
{
    count = 0;
    time.textContent = '00:00:00';
    clearInterval(timer);
    btnStart.disabled = false;
    btnStop.disabled = true;
});

btnStop.addEventListener('click', function() 
{
    clearInterval(timer);
    btnStop.disabled = true;
    btnStart.disabled = false;
});