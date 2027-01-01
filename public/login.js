function login() {

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("pass").value;

    try {

        if (email === "" || password === "") {
            throw new Error("Please fill all fields!");
        }

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            throw new Error("Enter a valid email address!");
        }

        if (password.length < 8) {
            throw new Error("Password must contain at least 8 characters!");
        }

        alert("Login successful!");

    } catch (error) {

        alert(error.message);

    }
}