
const roles = [
    "Embedded Systems",
    "IoT Developer",
    "Communication Networks",
    "Digital Image Processing"
];

const roleText = document.getElementById("role-text");

let index = 0;

function changeRole() {

    roleText.classList.remove("fade-in");
    roleText.classList.add("fade-out");

    setTimeout(() => {

        index = (index + 1) % roles.length;

        roleText.textContent = roles[index];

        roleText.classList.remove("fade-out");
        roleText.classList.add("fade-in");

    }, 600);

}

setInterval(changeRole, 2500);
