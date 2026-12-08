// addEventListener to open the modal
console.log("modal lecture")

export function modalListener () {
    console.log("modal listener")
    const modifyButton = document.querySelector("#myBtn")
    modifyButton.addEventListener("click", openModal)
}


// Replace gallery by form

const modalGallerySection = document.querySelector(".modal-gallery");

function replacebyForm (e) {
    // Replace the gallery of the modal by a form
    const toBeHiddenElement = document.querySelector(".modal-gallery");
    toBeHiddenElement.style.display = "none";
    const toBeDisplayedElement = document.querySelector(".modal-form");
    toBeDisplayedElement.style.display = "flex";
}

// Add listener to the Ajouter photos button
const photoButton = document.querySelector(".modal-content button .green-button");
function photoButtonListener (e) {  
  photoButton.addEventListener("click", replacebyForm)
}

function openModal () {
    // Get the modal
    const modal = document.getElementById("myModal");

    // Get the <span> element that closes the modal
    const span = document.querySelector("close");
    modal.style.display = "block";
    const isModalDisplayed = modal.style.display;
    
    span.addEventListener("click", () => {
        modal.style.display = "none"
    });

    // When the user clicks anywhere outside of the modal, close it
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
}


export function isModalOpen () {
    const isModalDisplayed = "block";
    if (isModalDisplayed) {
        return true
    } else {
        return false
    }
}

