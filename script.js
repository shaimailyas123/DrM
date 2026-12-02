
function showPageTwo() {

    document.getElementById("pageOne").classList.add("hidden");

    document.getElementById("pageTwo").classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}
