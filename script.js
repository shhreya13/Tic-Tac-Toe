let con=document.querySelectorAll(".con");
let res=document.querySelector(".res");
let msgcon=document.querySelector(".msg");
let h2=document.querySelector("h2");
let ne=document.querySelector(".new");


let turn=true;
const win=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],

];
con.forEach((boxes)=>{
    boxes.addEventListener("click",()=>{
        console.log("Clickk");
        if(turn===true){
            boxes.innerText="X";
            turn=false;
        }
        else{
            boxes.innerText="Y";
            turn=true;
        }
        boxes.disabled=true;
        winner();
    })

});

const show=(winn)=>{
    h2.innerText=`The winner is ${winn}`;
    msgcon.classList.remove("hide");
}

const winner=()=>{
    for(let i of win){
        let pos1=con[i[0]].innerText;
        let pos2=con[i[1]].innerText;
        let pos3=con[i[2]].innerText;
        if(pos1!="" && pos2!="" && pos3!=""){
            if(pos1===pos2 && pos2===pos3){
               console.log("Winner", pos1);
               show(pos1);
            }
        }
    }
}