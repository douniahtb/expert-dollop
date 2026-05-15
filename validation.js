function Validation_login() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "" && password === "") {
        alert("Email and Password are required");
        return false;
    }

    if (email === "") {
        alert("Email is required");
        return false;
    }

    if (password === "") {
        alert("Password is required");
        return false;
    }

    return true;
}


function Validation_infos() {

    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let age = document.getElementById("age").value;
    let phone = document.getElementById("phone").value;
    let email = document.getElementById("email").value;
    let address = document.getElementById("address").value;

    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirm_password").value;

    let wilaya = document.getElementById("wilaya").value;

    let gender = document.querySelector('input[name="gender"]:checked');

    if (fname === "" || lname === "" || email === "" || address === "") {
        alert("Please fill all required fields");
        return false;
    }

    if (age < 17 || age > 100) {
        alert("Age must be between 17 and 100");
        return false;
    }

    if (phone.length !== 9 && phone.length !== 10) {
        alert("Phone must be 9 or 10 digits");
        return false;
    }

    if (!gender) {
        alert("Please select gender");
        return false;
    }

    if (wilaya === "") {
        alert("Please choose a wilaya");
        return false;
    }

    if (password === "" || confirm === "") {
        alert("Password required");
        return false;
    }

    if (password !== confirm) {
        alert("Passwords do not match");
        return false;
    }

    return true;
}


/* VALIDATION ORDER PRODUCT */
function Validation_order() {

    let fullname = document.getElementById("fullname").value;
    let phone = document.getElementById("phone").value;
    let product = document.getElementById("product").value;
    let quantity = document.getElementById("quantity").value;
    let wilaya = document.getElementById("wilaya").value;
    let address = document.getElementById("address").value;

    if (
        fullname === "" ||
        phone === "" ||
        product === "" ||
        quantity === "" ||
        wilaya === "" ||
        address === ""
    ) {
        alert("Please fill all fields");
        return false;
    }

    if (quantity <= 0) {
        alert("Quantity must be greater than 0");
        return false;
    }

    alert("Order completed successfully");

    return true;
}