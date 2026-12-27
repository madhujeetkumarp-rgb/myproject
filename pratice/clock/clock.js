let hr = document.getElementById("hour");
let min = document.getElementById("min");
let sec = document.getElementById("sec");

function displayTime(){
    let date = new Date();


    // Getting hours , minute and secound from built in class of java script

    let h = date.getHours();
    let m =date.getMinutes();
    let s=date.getSeconds();

    let hRot = 30*h + m/2;
    let mRot = 6*m + s/10;
    let sRot = 6*s

    hr.style.transform=`rotate(${hRot}deg)`;
    min.style.transform=`rotate(${mRot}deg)`;
    sec.style.transform=`rotate(${sRot}deg)`;

}



setInterval(displayTime,1000);