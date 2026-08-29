let character=document.getElementById("data");
character.addEventListener("input",function()
{
    let count = character.value.length;
    let ans=document.getElementById("ans");
    if(count==100)
    {
        ans.innerHTML=`Only ${count} characters are allowed`;
    }
    else
    {
        ans.innerHTML=`${count} Characters pressed`;
    }
    
})