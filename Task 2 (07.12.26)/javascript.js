function validateLogin() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "Santhiya" && password === "12345") {

        document.getElementById("message").innerHTML =
            "Logined Successful! Welcome Santhiya.";

        document.getElementById("message").style.color = "black";

    } else {

        document.getElementById("message").innerHTML =
            "Invalid Username or Password.";

        document.getElementById("message").style.color = "gray";
    }

    return false;
}
