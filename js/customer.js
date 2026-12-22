
// ===== VENDORA CUSTOMER LOCATION =====

const customerLocationButton =
    document.getElementById("customer-location-button");

const customerLocationStatus =
    document.getElementById("customer-location-status");

let customerLatitude = null;
let customerLongitude = null;

customerLocationButton.addEventListener("click", function () {

    if (!navigator.geolocation) {

        customerLocationStatus.textContent =
            "Location is not supported by this browser.";

        return;
    }

    customerLocationStatus.textContent =
        "Detecting your current location...";

    navigator.geolocation.getCurrentPosition(

        function (position) {

            customerLatitude = position.coords.latitude;
            customerLongitude = position.coords.longitude;

            customerLocationStatus.textContent =
                "Your location has been detected successfully!";

        },

        function (error) {

            if (error.code === 1) {
                customerLocationStatus.textContent =
                    "Please allow location access.";
            } else {
                customerLocationStatus.textContent =
                    "Unable to detect location. Please try again.";
            }

        },

        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        }

    );

});

// ===== CUSTOMER AREA SEARCH =====

const areaSearchButton =
    document.getElementById("search-area-button");

const customerAreaInput =
    document.getElementById("customer-area");

const customerVendorList =
    document.getElementById("customer-vendor-list");

areaSearchButton.addEventListener("click", function () {

    const selectedArea = customerAreaInput.value.trim();

    if (!selectedArea) {
        customerVendorList.textContent =
            "Please enter an area name to search.";
        return;
    }

    customerVendorList.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Searching in: " + selectedArea;

    const message = document.createElement("p");
    message.textContent =
        "Area selected successfully. Vendor discovery will be connected to the shared database in the next phase.";

    customerVendorList.appendChild(heading);
    customerVendorList.appendChild(message);

});
