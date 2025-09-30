let a = document.getElementById("menuList")
menuList.style.maxHeight = "0px"

function toggleMenu () {
    if (menuList.style.maxHeight === "0px" || menuList.style.maxHeight === ""){
        menuList.style.maxHeight = "15rem"
    }else{
        menuList.style.maxHeight = "0px"
    }
}

function showTime (){
    let time = new Date ()
    let hours = time.getHours()
    let minutes = time.getMinutes()
    let seconds = time.getSeconds()

    if (hours < 10){
        hours = "0" + hours ; 
    }if (minutes < 10){
        minutes = "0" + minutes ;
    }if (seconds < 10){
        seconds = "0" + seconds ;
    }

    let currentTime = hours + ":" + minutes + ":" + seconds;

    document.getElementById("clock").innerText = currentTime
}
setInterval(showTime, 1000);

showTime()