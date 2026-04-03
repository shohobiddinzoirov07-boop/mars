// Form elementlarini ID orqali chaqirib olish (Selecting form elements via IDs)
const studentTab = document.getElementById("studentTab");
const parentTab = document.getElementById("parentTab");
const loginInput = document.getElementById("loginInput");
const passwordInput = document.getElementById("passwordInput");
const togglePasswordBtn = document.getElementById("togglePasswordBtn");
const qrLink = document.getElementById("qrLink");
const submitBtn = document.getElementById("submitBtn");

// Tablarni almashish funksiyasi (Tab switching functionality)
studentTab.addEventListener("click", () => {
    studentTab.classList.add("bg-white", "text-black", "shadow-sm");
    studentTab.classList.remove("text-gray-400");
    parentTab.classList.remove("bg-white", "text-black", "shadow-sm");
    parentTab.classList.add("text-gray-400");
});

parentTab.addEventListener("click", () => {
    parentTab.classList.add("bg-white", "text-black", "shadow-sm");
    parentTab.classList.remove("text-gray-400");
    studentTab.classList.remove("bg-white", "text-black", "shadow-sm");
    studentTab.classList.add("text-gray-400");
});

// Parolni ko'rsatish/yashirish (Show/Hide password)
togglePasswordBtn.addEventListener("click", () => {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
    
    // Icon o'zgarishi (Simple icon toggle logic)
    if (type === "text") {
        document.getElementById("eyeIcon").innerHTML = `
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
        `;
    } else {
        document.getElementById("eyeIcon").innerHTML = `
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 19c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
            <line x1="1" y1="1" x2="23" y2="23"></line>
        `;
    }
});

// Submit tugmasi (Submit button console output)

submitBtn.addEventListener ("click" , (e) => {
    e.preventDefault();

    const login = loginInput.value.trim();
    const password = passwordInput.value.trim();


    const findUser = students.find((student) => {
        return student.login === login && student.password === password;
    })

    if (findUser) { 
        localStorage.setItem("user" , JSON.stringify(findUser))
        alert("Hushkelib siz")
        window.location.href = "./student.html";
    }else{
        alert("Ma`lumot xato")
    }
}) 