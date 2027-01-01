function meal(){

let preference=document.getElementById("Preference").value;
let disease=document.getElementById("disease").value.trim();
let goals=document.getElementById("goals").value;

try{


    if(!preference||!disease||!goals){
        throw new Error("Please fill all field !")
    }
    alert("Successful")
}

catch(error){
    alert(error.message)
}


}