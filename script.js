function clock(){
    let now = new Date();
    let hour = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    document.getElementById("h2").innerHTML = `${hour}:${minutes}:${seconds}`; 
}

setInterval(clock, 1000);