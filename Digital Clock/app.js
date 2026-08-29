setInterval(function() 
{
let time=new Date();
let hr=time.getHours();
let min=time.getMinutes();
let sec=time.getSeconds();
let digitaltime=document.getElementById("time");
if(hr<12)
{
digitaltime.innerHTML=`${hr}:${min}:${sec} AM`;
}
else{
digitaltime.innerHTML=`${hr}:${min}:${sec} PM`;
}

}, 1000);



        
   