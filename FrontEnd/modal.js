
// addEventListener
console.log("modal lecture")
export function modalListener () {
    console.log("modal listener")
    const modifyButton = document.querySelector("#myBtn")
    modifyButton.addEventListener("click", openModal)
    // Ajouter un listener pour le ruban noir ?
}

function openModal () {

    // Get the modal
    const modal = document.getElementById("myModal");

    // Get the <span> element that closes the modal
    const span = document.getElementsByClassName("close")[0];
    modal.style.display = "block";

    span.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // When the user clicks anywhere outside of the modal, close it
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
}



