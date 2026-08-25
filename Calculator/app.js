let btn=document.getElementById("btn")
let res=document.getElementById("res");
btn.addEventListener("click",function(){
    let num1=document.getElementById("num1").value;
    let num2=document.getElementById("num2").value;
    let operation=document.getElementById("list").value;
    if(operation=='+')
    {
        res.innerHTML=num1+num2;
    }
    else if(operation=='-')
    {
        res.innerHTML=num1-num2;
    }
    else if(operation=='*')
    {
        res.innerHTML=num1*num2;
    }
    else if(operation=='/')
    {
        res.innerHTML=num1/num2;
    }
    else
    {
        res.innerHTML=num1%num2;
    }
})