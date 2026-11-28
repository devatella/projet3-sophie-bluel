

export function storeToken(data) {
    localStorage.setItem("myToken", data.token);
}

export function isUserLoggedIn() {
    const token = localStorage.getItem("myToken");
    if (token) {
        return true
    } else {
        return false;
    }
}

export function deleteToken (event) {
    event.preventDefault();
    const toDelete = localStorage.getItem("myToken");
    console.log(toDelete);
    localStorage.removeItem("myToken");
    window.location.reload();
}