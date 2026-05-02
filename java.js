let buttons=document.querySelectorAll(".btn")
let resetbutton=document.querySelector(".reset")
 
let turn0=true
 
 
const winpattern=[
    [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]
]
    
buttons.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        if(btn.innerText===""){
            if(turn0){
                btn.innerText="O"
            }else{
                btn.innerText="X"
            }
            turn0=!turn0
            checkWinner()
        }
    })
})

resetbutton.addEventListener("click",()=>{
    buttons.forEach((btn)=>{
        btn.innerText=""
    })
    turn0=true
})

function checkWinner(){
    let winner=false
    for(let pattern of winpattern){
        let pos1=buttons[pattern[0]].innerText
        let pos2=buttons[pattern[1]].innerText
        let pos3=buttons[pattern[2]].innerText
        
        if(pos1!="" && pos2!="" && pos3!=""){
            if(pos1===pos2 && pos2===pos3){
                winner=true
                alert(`Winner is ${pos1}`)
                return
            }
        }
    }
    
    let filled=0
    buttons.forEach((btn)=>{
        if(btn.innerText!=""){
            filled++
        }
    })
    
    if(filled===9 && !winner){
        alert("It's a draw!")
    }
}