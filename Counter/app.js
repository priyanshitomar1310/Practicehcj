// Increment Buttom
let Inbtn=document.getElementById("inc");
if(Inbtn)
{
    Inbtn.addEventListener("click",function(event){
        let res=Number(localStorage.getItem("score"))||0;
        res++;
        let value=document.getElementById("res");
        value.innerHTML=`The value becomes ${res}`; 
        localStorage.setItem("score",res);
        
    })
}

//  Decrement Button
let Dcbtn=document.getElementById("dec");
if(Dcbtn)
{
    Dcbtn.addEventListener("click",function(event){
        let res=Number(localStorage.getItem("score"))||0;
        if(res>=1)
          res--;
         let value=document.getElementById("res");
        value.innerHTML=`The value becomes ${res}`; 
        localStorage.setItem("score",res);
       
    })
}

// Reset Button
let resetbtn=document.getElementById("reset");
if(resetbtn)
{
    resetbtn.addEventListener("click",function(event){
        let res=Number(localStorage.getItem("score"))||0;
    res=0;
    let value=document.getElementById("res");
    value.innerHTML=`The value becomes ${res}`; 
    localStorage.setItem("score",res);
    })
    
}