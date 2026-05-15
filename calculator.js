//CALCULATION OPERATOR
let result=document.getElementById("inputext");

let calculate=(number) =>{
    result.value+=number;
}

let Result=()=>{
    try{
        result.value = eval(result.value)
    }
    catch(err){
        alert("Enter the valid input");
    }
}
function clr(){
    result.value= "";
}
function del(){
    result.value=result.value.slice(0,-1);
}

// TIMER
setInterval(timer, 1000);
    function timer(){
        let today = new Date();
        let time = today.toLocaleTimeString();

        document.getElementById("timer").innerHTML = time;
        document.getElementById("timer").style.color = "white";
    }