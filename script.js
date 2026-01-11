const display= document.getElementById('display')

function appendToDisplay(input){
    display.value+=input;
}

function calculate(){
   document.getElementById('result').innerHTML=eval(display.value); 
}

function clearDisplay(){
    display.value="";
    document.getElementById('result').innerHTML="0";
}

function deleteDisplay(){
    const newDisplay= display.value;
    display.value= newDisplay.substring(0,newDisplay.length -1);
}