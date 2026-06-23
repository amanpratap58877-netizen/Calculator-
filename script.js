const display=document.querySelector(".display");

function input(val){
  display.value+=val;
}
function cleardata(){
  display.value=""
}

function removeElement(){
  display.valuex=display.value.slice(0,-1);
}


function operation(){
  display.value = eval(display.value);
}


