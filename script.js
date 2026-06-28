// Dark Mode
const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// Book Package
function bookPackage(packageName) {
    alert("✅ Booking Successful!\n\nPackage: " + packageName);
}

// Search Destination
function searchPlace() {

    let place = document.getElementById("searchBox").value.toLowerCase();

    if(place==""){
        alert("Please enter a destination.");
    }
    else if(place.includes("goa")){
        alert("🌴 Goa package is available.");
    }
    else if(place.includes("manali")){
        alert("🏔️ Manali package is available.");
    }
    else if(place.includes("jaipur")){
        alert("🏰 Jaipur package is available.");
    }
    else{
        alert("Sorry! No package found for " + place);
    }

}

// Contact Form
const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("✅ Thank you! We will contact you soon.");

    form.reset();

});