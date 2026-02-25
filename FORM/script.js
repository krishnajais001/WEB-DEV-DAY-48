let form = document.querySelector("form");
let cancelBtn = document.querySelector("#cancel-btn");

form.addEventListener("submit", function (event) {
    event.preventDefault();   // stop reload

    let name = document.getElementById("name").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (name.length < 3) {
        alert("Name must be at least 3 characters");
        return;
    }

    if (!/^(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)) {
        alert("Password must be 8 characters, 1 uppercase & 1 number");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    alert("Form Submitted Successfully 🎉");
    form.reset();
});

cancelBtn.addEventListener("click", () => form.reset());