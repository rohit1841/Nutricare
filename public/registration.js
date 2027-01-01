function reg(){
    let name=document.getElementById("name").value.trim();
    let age=document.getElementById("age").value.trim();
    let weight=document.getElementById("weight").value.trim();
    let height=document.getElementById("height").value.trim();
    let gender=document.getElementById("gender").value.trim();
    let goal=document.getElementById("goal").value;

    try{
        if(!name||!age||!weight||!height||!gender||!goal)
        {
            throw new Error("Please fill all the filed !")

        }
        
        if (!/^[a-zA-Z ]+$/.test(name)) {
            throw new Error("Enter a valid  name!");
        }



        if (isNaN(age) || age <= 0) {
            throw new Error("Please enter a valid age!");
        }

        if (isNaN(weight) || weight <= 0) {
            throw new Error("Please enter a valid weight!");
        }

        if (isNaN(height) || height <= 0) {
            throw new Error("Please enter a valid height!");
        }

        alert("Registration Successful")
        


    }

    catch(error){
        alert(error.message)
    }


}