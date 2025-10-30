let user_input_element = document.getElementById('user-name');
let user_password_element = document.getElementById('user-password');
let paragraph_element = document.getElementById('verify-message');
let Password = "password";

function retrive_userName_password() {
    let accessUserName = user_input_element.value;
    let accessPassword = user_password_element.value;
    if (accessUserName === "" || accessPassword === "") {
        let display_message = "Enter Valid User name or Password ";
        paragraph_element.textContent = display_message;
        paragraph_element.style.color = "red";
        user_input_element.value = "";
        user_password_element.value = "";
    } else if (accessPassword === Password) {
        let display_message = "Hi " + accessUserName + " Your are sing in successully";
        paragraph_element.textContent = display_message;
        paragraph_element.style.color = "green";
        user_input_element.value = "";
        user_password_element.value = "";
    } else {
        let display_message = "Invalid password or username, Try again!";
        paragraph_element.textContent = display_message;
        paragraph_element.style.color = "red";
        user_input_element.value = "";
        user_password_element.value = "";
    }
}