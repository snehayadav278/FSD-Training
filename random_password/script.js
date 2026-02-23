
function generatePassword() {
    const length = 12;
    const characters = "0123456789";
    
    let password = "";
    
    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }
    
    document.getElementById("password").value = password;
}