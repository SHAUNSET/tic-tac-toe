let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnx = true;

const winningPatterns = [
    [0, 1, 2], // top row
    [3, 4, 5], // middle row
    [6, 7, 8], // bottom row
    [0, 3, 6], // left column
    [1, 4, 7], // middle column
    [2, 5, 8], // right column
    [0, 4, 8], // main diagonal
    [2, 4, 6]  // anti diagonal
];

const resetgame = () =>{
    turnx = true;
    enableBoxes();
    msgContainer.classList.add("hide")
}

boxes.forEach((box) => {
    box.addEventListener("click" , ()=>{
        console.log("box was clicked") ;
        if(turnx == true){
            box.innerText = "X";
            turnx = false;
        }
        else{
            box.innerText = "0";
            turnx = true;
        }
        box.disabled = true;

        checkwinner();
    })
})

const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

const showWinner = (winner) =>{
    msg.innerText = `Congratulations! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const checkwinner = () =>{
    for(pattern of winningPatterns){
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 == pos2 && pos2 == pos3){
                console.log("winner" , pos1)
                showWinner(pos1);
            }
        }
        
    }
}

resetbtn.addEventListener("click", resetgame);


const toggleBtn = document.querySelector("#toggle-theme");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});


box.classList.add("filled");
setTimeout(() => {
    box.classList.remove("filled");
    box.classList.add("filled-back");
}, 150);


