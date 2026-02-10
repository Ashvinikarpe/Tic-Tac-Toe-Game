let boxes=document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGamebtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

// Define Which Player turn 
let turn=true; 

const winPatterns=[
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8]
];


// Reset Game Function;

const resetGame=()=>{
  turn=true;
  enabledBoxes();
  msgContainer.classList.add("hide");
}


boxes.forEach((box)=>{
  box.addEventListener("click",()=>{
    if(turn){ // playero turn
       box.innerText="O";
       turn=false;

    }else{ //player X turn
      box.innerText="X";
      turn=true;
    }
    box.disabled=true;
    checkWinner();
  })
});


// After Winng Disabled Other Button.
const disabledBoxes=()=>{
  for(let box of boxes){
    box.disabled=true;
  }
}


const enabledBoxes=()=>{
  for(let box of boxes){
    box.disabled=false;
    box.innerText="";
  }

}


let showWinner=(winner)=>{
  msg.innerText=`Congratulations,Winner is ${winner}`;
 msgContainer.classList.remove("hide");
 disabledBoxes();
}
const checkWinner=()=>{
  for(let pattern of winPatterns){
   
    let pos1val=boxes[pattern[0]].innerText;
    let pos2val=boxes[pattern[1]].innerText;
    let pos3val=boxes[pattern[2]].innerText;
    
    if(pos1val !="" && pos2val !="" && pos3val !=""){
      if(pos1val===pos2val && pos2val === pos3val){
        console.log("wining",pos1val);
        showWinner(pos1val);

      }
    }

  }

};


newGamebtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);




