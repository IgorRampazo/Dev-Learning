function setTime() {
   let date = new Date();

   let hour = date.getHours();
   let minute = date.getMinutes();
   let second = date.getSeconds();

   console.clear();
   console.log(`${hour}:${minute}:${second}`);
}

let timer = setInterval(setTime, 1000);

setTimeout(() => clearInterval(timer), 5000);