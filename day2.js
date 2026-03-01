function dayif(){
    var day=Number(document.getElementById("day").value)
    if(day==1){
        alert("monday")
    }
    else if(day==2){
        alert("tuesday")
    }
    else if(day==3){
        alert("wednesday")
    }
    else if(day==4){
        alert("thrusday")
    }
    else if(day==5){
        alert("friday")
    }
    else if(day==6){
        alert("saturday")
    }
    else if(day==7){
        alert("sunday")
    }
    else{
        alert("invalid day")
    }
}

function dayswitch() {
    var day=Number(document.getElementById("day").value)
    switch(day){
        case 1:
            alert("monday");
            break;
        case 2:
            alert("tuesday");
            break;
        case 3:
            alert("wednesday");
            break;
        case 4:
            alert("thursday");
            break;
        case 5:
            alert("friday");
            break;
        case 6:
            alert("saturday");
            break
        case 7:
            alert("sunday");
            break;
        default:
            alert("invalid day");
}
}
    
        
        