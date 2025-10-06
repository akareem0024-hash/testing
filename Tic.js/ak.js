let boxes = document.querySelectorAll(".box");
let newgame = document.querySelector(".newbtn");
let restart = document.querySelector(".restart");
let msgContainer = document.querySelector(".msg-container");
let msg =document.querySelector("#msg");
let draw=document.querySelector(".draw-container");

let plyearO = true;
let count = 0;

const WinnerPattens =[
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [3, 4, 5],
    [2, 4, 6],
    [6, 7, 8],
];

const restartGame = ()=>{
    plyearO = true;
    enableBoxes();
    msgContainer.classList.add("hide")
}

boxes.forEach((box) =>{
box.addEventListener("click", () =>{
if(plyearO){
    box.innerText="O"
    plyearO = false;
    box.style.color="green" 
}else{
    box.innerText="X"
    plyearO = true;
    box.style.color="red"
}
box.disabled = true;
winnerCheck();
})
}
);

const disableBoxes = ()=> {
    for(let box of boxes) {
       box.disabled = true;
    }
};

const enableBoxes = ()=> {
    for(let box of boxes) {
       box.disabled = false;
       box.innerText= "";
    }
};

const showWinner = (winner)=>{
    msg.innerText = `Congratulation! of Winner ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}
const winnerCheck =()=>{
    for(patten of WinnerPattens){
        let postVlu1 = boxes[patten[0]].innerText;
        let postVlu2 = boxes[patten[1]].innerText;
        let postVlu3 = boxes[patten[2]].innerText;
        if(postVlu1 !="" &&  postVlu2 != "" && postVlu3 != "" ){
            if(postVlu1==postVlu2 && postVlu2==postVlu3 ){
                showWinner(postVlu1);
            }
        }
    }
}
newgame.addEventListener("click",restartGame);
restart.addEventListener("click",restartGame);




