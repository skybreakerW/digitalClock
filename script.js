
function updateClock(){
    const display = document.getElementById("display")
    const now = new Date()
    let hours = now.getHours()
    const minutes = now.getMinutes().toString().padStart(2, 0);
    const seconds = now.getSeconds().toString().padStart(2, 0);
    const meridiem = hours >= 12 ? "PM" : "AM";
    hours = hours % 12|| 12;
    hours = hours.toString().padStart(2, 0);
    const timestring = `${hours}:${minutes}:${seconds} ${meridiem}`
    display.textContent = timestring
}


updateClock();
setInterval(updateClock, 1000);
