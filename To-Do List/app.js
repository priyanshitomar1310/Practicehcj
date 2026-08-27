// Add Task Buuton
let Addbtn=document.getElementById("add");
if(Addbtn)
{
    Addbtn.addEventListener("click",function(event){
        event.preventDefault();
        let task=document.getElementById("input1").value;
        let tasklist=document.getElementById("list");
        let res=document.getElementById("newtask");
        res.innerHTML=task;
        let newtask=document.createElement("li");
        newtask.innerText=task;
        tasklist.appendChild(newtask);

    })
}

// Delete Button 
let Deletebtn=document.getElementById("delete");
if(Deletebtn)
{
    Deletebtn.addEventListener("click",function(event){
        event.preventDefault();
        let task=document.getElementById("input1").value;
        let tasklist=document.getElementById("list");
        let res=document.getElementById("newtask");
        res.innerHTML=task;
        let lastTask = tasklist.lastElementChild;
        if (lastTask) 
        {
        tasklist.removeChild(lastTask);
        }

    })
} 

// Show full list
let showBtn=document.getElementById("show");
if(showBtn)
{
    showBtn.addEventListener("click",function(event){
        event.preventDefault();
        let tasklist=document.getElementById("list");
        let showlist=document.getElementById("showlist");
        showlist.innerHTML=tasklist.innerHTML;
    })
}
