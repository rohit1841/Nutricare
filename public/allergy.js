

function mealss(){

        let milk =document.getElementById("milk").checked;
        let eggs =document.getElementById("eggs").checked;
        let treenuts =document.getElementById("treenuts").checked;
        let wheat =document.getElementById("wheats").checked;
        let fish =document.getElementById("fish").checked;
        let peanuts =document.getElementById("Peanuts").checked;
        let soya =document.getElementById("soya").checked;
        let none=document.getElementById("none").checked;


        try{


            if(!milk&&!eggs&&!treenuts&&!wheat&&!fish&&!peanuts&&!soya&&!none){
                throw new Error("Please select the following allergy ")
            }

            alert("Allergy Entered successful")
        }

        catch(error){
            alert(error.message)
        }

}