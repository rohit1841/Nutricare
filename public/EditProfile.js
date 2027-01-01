function edit(){
    let firstName=document.getElementById("first-name").value.trim();
    let lastName=document.getElementById("last-name").value.trim();
    let mobile=document.getElementById("mob").value.trim();
    let email=document.getElementById("email").value.trim();

 try {

        if (firstName === "" || lastName === "" ||mobile === "" || email === "") {

            throw new Error("Please fill all fields!");
        }

         if (!/^[a-zA-Z ]+$/.test(firstName)) {
            throw new Error("Enter a valid first name!");
        }

        if (!/^[a-zA-Z ]+$/.test(lastName)) {
            throw new Error("Enter a valid last name!");
        }

        if (mobile.length !== 10) {
            throw new Error("Enter a valid 10 digit mobile number!");
        }

        if(!Number.isInteger(mobile)){
            throw new Error("PLease enter digtits ")
        }
           if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            throw new Error("Enter a valid email address!");
        }


        alert("Profile updated successfully!");

    } catch (error) {

        alert(error.message);

    }
}


