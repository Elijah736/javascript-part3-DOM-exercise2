const profilecard = document.getElementById("ProfileCard");
const updatename = document.getElementById("updatenamebtn")
const updaterole = document.getElementById("updaterolebtn")
const togglestatus = document.getElementById("togglestatusbtn")
const changeimg = document.getElementById("changeImageBtn")
const names = document.getElementById("name")
const occu = document.getElementById("occupation")
const desc = document.getElementById("about")
const img = document.getElementById("Profileimg")

updatename.addEventListener("click", function()  {
    const updatenames = prompt("Enter new name");
    names.textContent = updatenames;
});

updaterole.addEventListener("click", function(){
    const updateroles = prompt("Enter new role");
    occu.textContent = updateroles;
})

changeimg.addEventListener("click", function(){
    const change = prompt("Enter Image URL");
    if (change) {
        img.src = change
    }
    img.textContent = change;
})

togglestatus.addEventListener("click", function(){
    profilecard.classList.toggle("active-status")
})

