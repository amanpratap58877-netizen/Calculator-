
const key=document.querySelector(".num");
const inpt=document.querySelector(".inp");
const ac=document.querySelector(".ac")


document.addEventListener("keydown",(events)=>{
  if(".1234567890+-/*".includes(events.key)){
    inpt.value+=`${events.key}`;
  }

else if(events.key==="c"){
    inpt.value="";
  }

  else if(events.key==="Enter"){
     inpt.value=eval(inpt.value);
  }

  else if(events.key==="Backspace"){
    inpt.value=inpt.value.slice(0,-1)
  }
})


function numb(val){
  inpt.value+=val;
}

function acl(){
  inpt.value=""
}



function operation(){
  inpt.value = eval(inpt.value);
}












