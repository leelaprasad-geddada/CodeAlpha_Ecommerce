// ==========================
// Register User
// ==========================

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    // Validation

    if(name === "" || email === "" || password === "" || confirmPassword === ""){

        alert("Please fill all fields.");

        return;

    }

    if(password !== confirmPassword){

        alert("Passwords do not match.");

        return;

    }

    try{

        const response = await fetch("/api/register",{

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify({

                name,

                email,

                password

            })

        });

        const data = await response.json();

        if(data.success){

            alert("Registration Successful!");

            window.location.href = "login.html";

        }

        else{

            alert(data.message || "Registration Failed");

        }

    }

    catch(error){

        console.log(error);

        alert("Server Error");

    }

});
