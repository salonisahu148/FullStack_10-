// function addtask(){
//     const newtask=document.getElementById("taskinput").value.trim();
//     const Li=document.createElement("li");
//     Li.classList.add("p-3");
   

//   const SPAN = document.createElement("span");
//   SPAN.textContent = newtask;

//   const BUTTON = document.createElement("button");
//   BUTTON.classList.add("btn", "btn-danger", "btn-sm", "ms-3");
//   BUTTON.textContent = "Delete";
//   BUTTON.onclick = () => Li.remove();
//    const BUTTONedit = document.createElement("button");
//   BUTTONedit.classList.add("btn", "btn-primary", "btn-sm", "ms-3");
//   BUTTONedit.textContent = "Edit";
//  BUTTON.onclick = () => Li.addtask;

//   Li.appendChild(SPAN);
//   Li.appendChild(BUTTON);
//    Li.appendChild(BUTTONedit);

//   document.getElementById("taskList").appendChild(Li);

//   document.getElementById("taskinput").value = "";
// }

// Get saved passwords from localStorage
let passwords = JSON.parse(localStorage.getItem("passwords")) || [];

// Function to save password
function savePassword() {

    let website = document.getElementById("website").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // Check empty fields
    if (website === "" || username === "" || password === "") {
        alert("Please fill all fields!");
        return;
    }

    // Create password object
    let passwordData = {
        website: website,
        username: username,
        password: password
    };

    // Add object to array
    passwords.push(passwordData);

    // Save array in localStorage
    localStorage.setItem("passwords", JSON.stringify(passwords));

    // Clear input fields
    document.getElementById("website").value = "";
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";

    // Display passwords
    displayPasswords();
}

// Function to display passwords
function displayPasswords() {

    let passwordList = document.getElementById("passwordList");

    passwordList.innerHTML = "";

    passwords.forEach(function(item, index) {

        let div = document.createElement("div");

        div.className = "password-item";

        div.innerHTML = `
            <h3>${item.website}</h3>
            <p>Username: ${item.username}</p>
            <p>Password: <span id="pass${index}">********</span></p>

            <button onclick="showPassword(${index})">
                Show Password
            </button>

            <button onclick="deletePassword(${index})">
                Delete password
            </button>
        `;

        passwordList.appendChild(div);

    });
}

// Function to show password
function showPassword(index) {

    let pass = document.getElementById("pass" + index);

    if (pass.innerText === "********") {
        pass.innerText = passwords[index].password;
    } else {
        pass.innerText = "********";
    }

}

// Function to delete password
function deletePassword(index) {

    passwords.splice(index, 1);

    localStorage.setItem("passwords", JSON.stringify(passwords));

    displayPasswords();

}

// Display saved passwords when page loads
displayPasswords();
