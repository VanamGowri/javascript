function check(){ 
    let inventori = "mobile,laptop,tablet,desktop,smartwatch,camera";

    let values = document.getElementById("check").value;

    if(inventori.includes(values)){
        document.writeln("found<br>");

        let finalSize = values.length;
        let initialSize = inventori.indexOf(values);  // ✅ position

        let slicing = inventori.slice(initialSize, initialSize + finalSize);
        document.writeln(slicing);
    }
    else{
        document.writeln("not found");
    }
}
