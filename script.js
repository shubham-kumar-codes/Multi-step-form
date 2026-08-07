// ==========================
// Parent State Object
// ==========================

const formData = {
    fullName: "",
    email: "",
    phone: "",
    username: "",
    password: ""
};

let currentStep = 1;

// ==========================
// Elements
// ==========================

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");

const progressBar = document.getElementById("progressBar");

const next1 = document.getElementById("next1");
const next2 = document.getElementById("next2");

const back1 = document.getElementById("back1");
const back2 = document.getElementById("back2");

// Inputs

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");

const username = document.getElementById("username");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// Review

const reviewName = document.getElementById("reviewName");
const reviewEmail = document.getElementById("reviewEmail");
const reviewPhone = document.getElementById("reviewPhone");
const reviewUsername = document.getElementById("reviewUsername");

// ==========================
// Show Step
// ==========================

function showStep(step){

    step1.classList.remove("active");
    step2.classList.remove("active");
    step3.classList.remove("active");

    if(step===1){
        step1.classList.add("active");
        progressBar.style.width="33%";
    }

    if(step===2){
        step2.classList.add("active");
        progressBar.style.width="66%";
    }

    if(step===3){

        step3.classList.add("active");
        progressBar.style.width="100%";

        reviewName.textContent=formData.fullName;
        reviewEmail.textContent=formData.email;
        reviewPhone.textContent=formData.phone;
        reviewUsername.textContent=formData.username;
    }

    currentStep=step;
}

// ==========================
// Save State
// ==========================

function saveData(){

    formData.fullName=fullName.value.trim();
    formData.email=email.value.trim();
    formData.phone=phone.value.trim();

    formData.username=username.value.trim();
    formData.password=password.value;
}

// ==========================
// Restore State
// ==========================

function restoreData(){

    fullName.value=formData.fullName;
    email.value=formData.email;
    phone.value=formData.phone;

    username.value=formData.username;
    password.value=formData.password;
    confirmPassword.value=formData.password;
}

// ==========================
// Navigation
// ==========================

back1.addEventListener("click", () => {

    saveData();
    restoreData();
    showStep(1);

});

back2.addEventListener("click", () => {

    saveData();
    restoreData();
    showStep(2);

});

// ==========================
// Initial Step
// ==========================

showStep(1);
// ==========================
// Error Elements
// ==========================

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");

const usernameError = document.getElementById("usernameError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

const togglePassword = document.getElementById("togglePassword");

// ==========================
// Regular Expressions
// ==========================

const nameRegex = /^[A-Za-z ]{3,}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[6-9]\d{9}$/;
const passwordRegex = /^.{8,}$/;

// ==========================
// Step 1 Validation
// ==========================

function validateStep1(){

    let valid = true;

    if(!nameRegex.test(fullName.value.trim())){
        nameError.textContent = "Enter valid full name";
        valid = false;
    }else{
        nameError.textContent = "";
    }

    if(!emailRegex.test(email.value.trim())){
        emailError.textContent = "Enter valid email";
        valid = false;
    }else{
        emailError.textContent = "";
    }

    if(!phoneRegex.test(phone.value.trim())){
        phoneError.textContent = "Enter valid phone number";
        valid = false;
    }else{
        phoneError.textContent = "";
    }

    next1.disabled = !valid;

    return valid;
}

// ==========================
// Step 2 Validation
// ==========================

function validateStep2(){

    let valid = true;

    if(username.value.trim().length < 4){
        usernameError.textContent = "Minimum 4 characters";
        valid = false;
    }else{
        usernameError.textContent = "";
    }

    if(!passwordRegex.test(password.value)){
        passwordError.textContent = "Minimum 8 characters";
        valid = false;
    }else{
        passwordError.textContent = "";
    }

    if(confirmPassword.value !== password.value || confirmPassword.value===""){
        confirmPasswordError.textContent = "Password does not match";
        valid = false;
    }else{
        confirmPasswordError.textContent = "";
    }

    next2.disabled = !valid;

    return valid;
}

// ==========================
// Real Time Validation
// ==========================

fullName.addEventListener("input", validateStep1);
email.addEventListener("input", validateStep1);
phone.addEventListener("input", validateStep1);

username.addEventListener("input", validateStep2);
password.addEventListener("input", validateStep2);
confirmPassword.addEventListener("input", validateStep2);

// ==========================
// Show / Hide Password
// ==========================

togglePassword.addEventListener("click",()=>{

    if(password.type==="password"){

        password.type="text";
        confirmPassword.type="text";
        togglePassword.textContent="Hide";

    }else{

        password.type="password";
        confirmPassword.type="password";
        togglePassword.textContent="Show";

    }

});

// ==========================
// Submit Functionality
// ==========================

const submitBtn = document.getElementById("submitBtn");
const successScreen = document.getElementById("successScreen");
const formCard = document.querySelector(".form-card");

submitBtn.addEventListener("click", function () {

    if(!validateStep2()){
        return;
    }

    saveData();

    console.clear();

    console.log("========= USER DATA =========");
    console.log(formData);

    step1.classList.remove("active");
    step2.classList.remove("active");
    step3.classList.remove("active");

    successScreen.style.display = "block";

    progressBar.style.width = "100%";

});

// ==========================
// Extra Safety
// ==========================

next1.addEventListener("click", function () {

    if (!validateStep1()) return;

    saveData();
    showStep(2);

});

next2.addEventListener("click", function () {

    if (!validateStep2()) return;

    saveData();
    showStep(3);

});

// ==========================
// Prevent Empty Spaces
// ==========================

fullName.addEventListener("blur", () => {
    fullName.value = fullName.value.trim();
});

email.addEventListener("blur", () => {
    email.value = email.value.trim();
});

phone.addEventListener("blur", () => {
    phone.value = phone.value.trim();
});

username.addEventListener("blur", () => {
    username.value = username.value.trim();
});

// ==========================
// Save While Typing
// ==========================

function autoSave() {

    formData.fullName = fullName.value.trim();
    formData.email = email.value.trim();
    formData.phone = phone.value.trim();
    formData.username = username.value.trim();
    formData.password = password.value;

}

fullName.addEventListener("input", autoSave);
email.addEventListener("input", autoSave);
phone.addEventListener("input", autoSave);
username.addEventListener("input", autoSave);
password.addEventListener("input", autoSave);

// ==========================
// Debug
// ==========================

console.log("Multi Step Form Loaded Successfully...");
// Initial Validation
validateStep1();
validateStep2();