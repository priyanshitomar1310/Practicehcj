let btn=document.getElementById("generateColor");
if(btn)
{
    btn.addEventListener("click",function(event){
        event.preventDefault();
        let red = Math.floor(Math.random() * 256);
        let green= Math.floor(Math.random() * 256);
        let blue= Math.floor(Math.random() * 256);
        let divcolor=document.getElementById("div1");
        divcolor.style.backgroundColor = `rgb(${red},${green},${blue})`;
    })
}