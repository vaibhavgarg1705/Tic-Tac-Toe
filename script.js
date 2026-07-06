console.log("Welcome to MyTicTacToe");

let music = new Audio("music.mp3");
let audioturn = new Audio("ting.mp3");
let gameover = new Audio("gameover.mp3");

let game = false;
let turn = "X";

// Change Turn
const changeTurn = () => {
    return turn === "X" ? "O" : "X";
};

// Check Win
const checkWin = () => {

    let boxtext = document.getElementsByClassName("boxtext");

    let wins = [
        [0,1,2,5,5,0],
        [3,4,5,5,15,0],
        [6,7,8,5,25,0],
        [0,3,6,-5,15,90],
        [1,4,7,5,15,90],
        [2,5,8,15,15,90],
        [0,4,8,5,15,45],
        [2,4,6,5,15,135]
    ];

    wins.forEach((e)=>{

        if(
            boxtext[e[0]].innerText === boxtext[e[1]].innerText &&
            boxtext[e[1]].innerText === boxtext[e[2]].innerText &&
            boxtext[e[0]].innerText !== ""
        ){

            game = true;

            document.querySelector(".info").innerText =
            boxtext[e[0]].innerText + " WON 🎉";

            gameover.currentTime = 0;
            gameover.play();

            document.querySelector(".imgbox img").style.width = "156px";

            let line = document.querySelector(".line");

            line.style.transform =
            `translate(${e[3]}vw, ${e[4]}vw) rotate(${e[5]}deg)`;

            line.style.width = "20vw";
        }

    });

};

// Check Draw
const checkDraw = () => {

    let boxtext = document.getElementsByClassName("boxtext");
    let filled = true;

    Array.from(boxtext).forEach((element)=>{
        if(element.innerText === ""){
            filled = false;
        }
    });

    if(filled && !game){

        game = true;

        document.querySelector(".info").innerText =
        "Match Draw 🤝";

        gameover.currentTime = 0;
        gameover.play();
    }

};

// Main Logic

let boxes = document.getElementsByClassName("box");

Array.from(boxes).forEach((element)=>{

    let boxtext = element.querySelector(".boxtext");

    element.addEventListener("click",()=>{

        if(boxtext.innerText === "" && !game){

            boxtext.innerText = turn;

            audioturn.currentTime = 0;
            audioturn.play();

            checkWin();
            checkDraw();

            if(!game){

                turn = changeTurn();

                document.querySelector(".info").innerText =
                "Turn for " + turn;

            }

        }

    });

});

// Reset

document.getElementById("reset").addEventListener("click",()=>{

    let boxtext = document.querySelectorAll(".boxtext");

    Array.from(boxtext).forEach((element)=>{
        element.innerText = "";
    });

    turn = "X";
    game = false;

    document.querySelector(".info").innerText =
    "Turn for " + turn;

    document.querySelector(".imgbox img").style.width = "0px";

    let line = document.querySelector(".line");

    line.style.transition = "none";
    line.style.width = "0vw";
    line.style.transform = "translate(0,0) rotate(0deg)";

    // Force repaint
    void line.offsetWidth;

    line.style.transition = "width 1s ease-in-out";

});