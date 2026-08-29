let showbtn=document.getElementById("show");
if(showbtn)
{
    showbtn.addEventListener("click",function(){
        let pass=document.getElementById("password");
        let finalpass=document.getElementById("finalpass");
        finalpass.innerText=pass.value;
    })
}
let hidebtn=document.getElementById("hide");
if(hidebtn)
{
    hidebtn.addEventListener("click",function(){
        let pass=document.getElementById("password");
        let finalpass=document.getElementById("finalpass");
        finalpass.innerText="";
        for(let i=0;i<pass.value.length;i++)
        {
            finalpass.innerText+='*';
        }
    })
}