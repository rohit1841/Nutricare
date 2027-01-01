function signup(){
 
    let firstName=document.getElementById("fname").value.trim();
    let lastName=document.getElementById("lname").value.trim();
    let email=document.getElementById("email").value.trim();
    let password=document.getElementById("pass").value;
    let confirmPass=document.getElementById("confpass").value;
    let age=document.getElementById("age").value;
    let gender=document.getElementById("gender").value;

    try{

        if(!firstName||!lastName||!email||!password||!confirmPass||!gender||!age){
            throw new Error("PLease fill all fields ! ")
        }

        if (!/^[a-zA-Z ]+$/.test(firstName)) {
            throw new Error("Enter a valid first name!");
        }

        if (!/^[a-zA-Z ]+$/.test(lastName)) {
            throw new Error("Enter a valid last name!");
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            throw new Error("Enter a valid email address!");
        }

        if(password.length<8){
            throw new Error("Password must contain at least  characters")
        }

        if(password!==confirmPass){
            throw new Error("Password do not match !")

        }

        alert("Sign up successful")

    }


    catch(error){
        alert(error.message);
    }

}