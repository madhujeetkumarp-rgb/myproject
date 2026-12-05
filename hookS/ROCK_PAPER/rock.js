let  userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");
let genCompChoice = ()=>{
    const option = ["rock","paper","scissors"];
    const randIdx = (Math.floor(Math.random()*3));
    return option[randIdx];
}
const drawGame =()=>{
    msg.innerText="Draw";
    msg.style.backgroundColor="yellow"
}
const showWinner =(userWin)=>{
    if (userWin){
        userScore++;
        userscorepara.innerText=userScore;
        msg.innerText="you Win"
        msg.style.backgroundColor="green"
    }else{
        compScore++;
        compscorepara.innerText=compScore;
        msg.innerText="you lose"
        msg.style.backgroundColor="blue"
    }
}
let playGame = (userChoice)=>{
    const compChoice = genCompChoice();

    if(userChoice === compChoice){
        drawGame();
    }else  {
        let userWin = true;
        if(userChoice === "rock"){
            userWin = compChoice === paper ? false: true;
        }else if (userChoice === "paper"){
            userWin = compChoice === "scissors" ?  false: true;
        }else{
           userWin =  compChoice === "rock"?false:true;
        }
        showWinner(userWin);
    }
};

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});                                           