
       box = document.querySelectorAll(".box");
console.log(box);

winner = document.getElementById("winner");
winner.style.top = "-200px";

checked = "X";
checkwinner=true
function selectbox(e) {
  if(checkwinner){
    if (e.target.innerText == "") {
    if (checked == "X") {
      e.target.innerText = checked;
      e.target.style.color = "red";
      if (Result()) {
          winner.innerText = `WINNER IS:- ${checked}`;
        winner.style.top = "300px";
        checkwinner= false
      }
      {
        checked = "O";
      }
    } else {
      e.target.innerText = checked;
      e.target.style.color = "blue";
      if (Result()) {
        winner.innerText = `WINNER IS:- ${checked}`;
        winner.style.top = "300px";
        checkwinner= false

      }
      {
        checked = "X";
      }
    }
  }
  }
}

function Result() {
  passkey = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let [a, b, c] of passkey) {
    if (
      box[a].innerText != "" &&
      box[a].innerText == box[b].innerText &&
      box[a].innerText == box[c].innerText
    ) {
        box[a].style.background='orangered'
        box[b].style.background='orangered'
        box[c].style.background='orangered'
      return true;
    }
  }
}



function GameReset(){
    winner.style.top='-200px'
        checkwinner= true
    for(let a of box){
        a.innerText=""
        a.style.background='none'
    }

}
