function checkValue(){
    let n = document.getElementById("num").value;
    let num = Number(n);

    if(isNaN(num)){
        document.getElementById("result").innerHTML = "Enter Valid Nmber";
        return;
    }

    if(num >= 40){
        document.getElementById("result").innerHTML ="Bohat Garmi h";
    } else if (num >= 30){
        document.getElementById("result").innerHTML ="Garmi h";
    } else if (num >= 20){ 
        document.getElementById("result").innerHTML ="Normal h";
    } else if(num >= 10) { 
        document.getElementById("result").innerHTML ="Thand h";
    } else{
        document.getElementById("result").innerHTML = "Bohat Thand h";
    }
}
