function meal(){

let preference=document.getElementById("Preference").value;
let disease=document.getElementById("disease").value.trim();
let goals=document.getElementById("goals").value;

try{


    if(!preference||!disease||!goals){
        throw new Error("Please fill all field !")
    }

        if(!Number.isInteger(disease)){
            throw new Error("Do not enter number")
        }

    alert(" Data filled Successful")
}

catch(error){
    alert(error.message)
}


}