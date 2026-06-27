
    const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const output = document.getElementById("output");
const error = document.getElementById("error");

const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const specialChars = "!@#$%^&*()_+-=[]{}|;:,.<>?/";

lengthInput.addEventListener("input", () => {
    lengthValue.textContent = lengthInput.value;
});

function generatePassword() {
    const length = parseInt(lengthInput.value);

    const useUppercase = document.getElementById("uppercase").checked;
    const useLowercase = document.getElementById("lowercase").checked;
    const useNumbers = document.getElementById("numbers").checked;
    const useSpecial = document.getElementById("special").checked;

    let charset = "";

    if (useUppercase) charset += uppercaseChars;
    if (useLowercase) charset += lowercaseChars;
    if (useNumbers) charset += numberChars;
    if (useSpecial) charset += specialChars;

    if (charset === "") {
        error.textContent = "Please select at least one character type.";
        output.textContent = "";
        return;
    }

    let password = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        password += charset[randomIndex];
    }

    error.textContent = "";
    output.textContent = password;
}

function copyPassword() {
    const password = output.textContent;

    if (
        password === "" ||
        password === "Your password will appear here"
    ) {
        return;
    }

    navigator.clipboard.writeText(password)
        .then(() => {
            alert("Password copied successfully!");
        })
        .catch(() => {
            alert("Failed to copy password.");
        });
}

generatePassword();