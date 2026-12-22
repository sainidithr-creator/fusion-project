
document.addEventListener("DOMContentLoaded", function () {

    const loginPage = document.getElementById("login-page");
    const dashboardPage = document.getElementById("dashboard-page");
    const billingPage = document.getElementById("billing-page");
    const historyPage = document.getElementById("sales-history-page");

    const loginSection = document.getElementById("login-section");
    const registerSection = document.getElementById("register-section");

    let billItems = [];

    // SALES STORAGE
    function getSavedSales() {
        return JSON.parse(localStorage.getItem("vendoraSales") || "[]");
    }

    function saveSales(sales) {
        localStorage.setItem("vendoraSales", JSON.stringify(sales));
    }

    function getToday() {
        const date = new Date();

        return [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, "0"),
            String(date.getDate()).padStart(2, "0")
        ].join("-");
    }

    // DASHBOARD
    function updateDashboard() {

        const sales = getSavedSales();
        const todaySales = sales.filter(sale => sale.date === getToday());

        const revenue = todaySales.reduce(
            (sum, sale) => sum + sale.total, 0
        );

        document.getElementById("today-revenue").textContent =
            "₹" + revenue.toFixed(2);

        document.getElementById("today-sales").textContent =
            todaySales.length;

        const recentMessage =
            document.getElementById("recent-sales-message");

        if (todaySales.length === 0) {
            recentMessage.textContent =
                "No sales recorded yet. Create your first bill!";
        } else {
            const latestSale = todaySales[todaySales.length - 1];

            recentMessage.textContent =
                "Latest bill: ₹" + latestSale.total.toFixed(2) +
                " | Payment: " + latestSale.payment +
                " | Today's bills: " + todaySales.length;
        }
    }

    // REGISTRATION
    document.getElementById("show-register").addEventListener("click", function () {
        loginSection.hidden = true;
        registerSection.hidden = false;
    });

    document.getElementById("show-login").addEventListener("click", function () {
        registerSection.hidden = true;
        loginSection.hidden = false;
    });

    document.getElementById("register-form").addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("vendor-name").value.trim();
        const phone = document.getElementById("register-phone").value.trim();
        const address = document.getElementById("vendor-address").value.trim();

        const password = document.getElementById("register-password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        localStorage.setItem("vendoraDemoVendor", JSON.stringify({
            name: name,
            phone: phone,
            address: address
        }));

        alert("Demo registration successful! Please login.");

        registerSection.hidden = true;
        loginSection.hidden = false;

        document.getElementById("login-phone").value = phone;
        document.getElementById("login-password").value = "";
    });

    // LOGIN
    document.getElementById("login-form").addEventListener("submit", function (event) {
        event.preventDefault();

        const phone = document.getElementById("login-phone").value.trim();
        const password = document.getElementById("login-password").value;

        const savedVendor = JSON.parse(
            localStorage.getItem("vendoraDemoVendor") || "null"
        );

        if (!savedVendor || savedVendor.phone !== phone) {
            alert("Vendor not found. Please register first.");
            return;
        }

        if (!password) {
            alert("Please enter your password.");
            return;
        }

        loginPage.hidden = true;
        dashboardPage.hidden = false;

        document.querySelector(".dashboard-welcome h1").textContent =
            "Good Evening, " + savedVendor.name + "!";

        updateDashboard();
    });

    // LOGOUT
    document.getElementById("logout-button").addEventListener("click", function () {
        dashboardPage.hidden = true;
        billingPage.hidden = true;
        historyPage.hidden = true;
        loginPage.hidden = false;

        document.getElementById("login-password").value = "";
    });

    // OPEN BILLING
    document.getElementById("create-bill-button").addEventListener("click", function () {
        dashboardPage.hidden = true;
        billingPage.hidden = false;
    });

    // BACK FROM BILLING
    document.getElementById("back-dashboard").addEventListener("click", function () {
        billingPage.hidden = true;
        dashboardPage.hidden = false;
        updateDashboard();
    });

    // BILL DISPLAY
    function updateBillDisplay() {

        const billTable = document.getElementById("bill-items");
        const totalDisplay = document.getElementById("bill-total");

        billTable.innerHTML = "";

        if (billItems.length === 0) {
            billTable.innerHTML =
                '<tr><td colspan="5">No items added yet.</td></tr>';
        }

        let total = 0;

        billItems.forEach(function (item, index) {

            total += item.amount;

            const row = document.createElement("tr");

            [
                item.name,
                item.weight + " g",
                "₹" + item.pricePerKg.toFixed(2),
                "₹" + item.amount.toFixed(2)
            ].forEach(function (value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");
            const removeButton = document.createElement("button");

            removeButton.type = "button";
            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", function () {
                billItems.splice(index, 1);
                updateBillDisplay();
            });

            actionCell.appendChild(removeButton);
            row.appendChild(actionCell);
            billTable.appendChild(row);
        });

        totalDisplay.textContent = "₹" + total.toFixed(2);
    }

    // ADD VEGETABLE
    document.getElementById("add-vegetable-button").addEventListener("click", function () {

        const name = document.getElementById("vegetable-name").value;
        const weight = Number(document.getElementById("vegetable-weight").value);
        const pricePerKg = Number(document.getElementById("vegetable-price").value);

        if (!name || !Number.isFinite(weight) ||
            !Number.isFinite(pricePerKg) || weight <= 0 || pricePerKg <= 0) {
            alert("Please enter a valid vegetable, weight and price.");
            return;
        }

        billItems.push({
            name: name,
            weight: weight,
            pricePerKg: pricePerKg,
            amount: (weight / 1000) * pricePerKg
        });

        updateBillDisplay();

        document.getElementById("vegetable-name").value = "";
        document.getElementById("vegetable-weight").value = "";
        document.getElementById("vegetable-price").value = "";
    });

    // COMPLETE BILL
    document.getElementById("complete-bill-button").addEventListener("click", function () {

        if (billItems.length === 0) {
            alert("Please add at least one vegetable.");
            return;
        }

        const total = billItems.reduce(
            (sum, item) => sum + item.amount, 0
        );

        const payment = document.getElementById("payment-method").value;

        const sales = getSavedSales();

        sales.push({
            id: Date.now(),
            date: getToday(),
            time: new Date().toLocaleTimeString(),
            items: [...billItems],
            total: total,
            payment: payment
        });

        saveSales(sales);

        alert("Bill saved successfully! Total: ₹" + total.toFixed(2));

        billItems = [];
        updateBillDisplay();

        document.getElementById("payment-method").value = "Cash";

        billingPage.hidden = true;
        dashboardPage.hidden = false;

        updateDashboard();
    });

    // OPEN SALES HISTORY
    document.getElementById("sales-history-button").addEventListener("click", function () {

        dashboardPage.hidden = true;
        historyPage.hidden = false;

        displaySalesHistory();
    });

    // DISPLAY SALES HISTORY
    function displaySalesHistory() {

        const sales = getSavedSales();
        const historyList = document.getElementById("sales-history-list");

        historyList.innerHTML = "";

        if (sales.length === 0) {
            historyList.innerHTML =
                '<tr><td colspan="4" class="history-empty">No transactions recorded yet.</td></tr>';
            return;
        }

        sales.slice().reverse().forEach(function (sale) {

            const row = document.createElement("tr");

            const dateCell = document.createElement("td");
            dateCell.textContent = sale.date + " " + (sale.time || "");
            row.appendChild(dateCell);

            const itemsCell = document.createElement("td");

            itemsCell.textContent = sale.items
                .map(item => item.name + " (" + item.weight + "g)")
                .join(", ");

            row.appendChild(itemsCell);

            const totalCell = document.createElement("td");
            totalCell.textContent = "₹" + sale.total.toFixed(2);
            row.appendChild(totalCell);

            const paymentCell = document.createElement("td");
            paymentCell.textContent = sale.payment;
            row.appendChild(paymentCell);

            historyList.appendChild(row);
        });
    }

    // BACK FROM HISTORY
    document.getElementById("history-back-dashboard").addEventListener("click", function () {
        historyPage.hidden = true;
        dashboardPage.hidden = false;
        updateDashboard();
    });

    // OTHER BUTTONS
    document.getElementById("manage-prices-button").addEventListener("click", function () {
        alert("Vegetable price management module will be built next.");
    });

    document.getElementById("lighting-button").addEventListener("click", function () {
        alert("ESP32 smart lighting module will be connected later.");
    });

});

// ===== VEGETABLE PRICE MANAGEMENT =====

const pricePage = document.getElementById("prices-page");
const priceBackButton = document.getElementById("prices-back-dashboard");
const priceVegetable = document.getElementById("price-vegetable");
const priceInput = document.getElementById("price-per-kg");
const savePriceButton = document.getElementById("save-price-button");
const vegetablePriceList = document.getElementById("vegetable-price-list");

function getVegetablePrices() {
    return JSON.parse(localStorage.getItem("vendoraVegetablePrices")) || {};
}

function displayVegetablePrices() {
    const prices = getVegetablePrices();
    vegetablePriceList.innerHTML = "";

    const vegetables = Object.keys(prices);

    if (vegetables.length === 0) {
        vegetablePriceList.textContent = "No prices saved yet.";
        return;
    }

    vegetables.forEach(function (vegetable) {
        const row = document.createElement("div");
        row.className = "price-row";

        const name = document.createElement("strong");
        name.textContent = vegetable;

        const price = document.createElement("span");
        price.textContent = "₹" + prices[vegetable] + " / kg";

        row.appendChild(name);
        row.appendChild(price);
        vegetablePriceList.appendChild(row);
    });
}

if (savePriceButton) {
    savePriceButton.addEventListener("click", function () {
        const vegetable = priceVegetable.value;
        const price = Number(priceInput.value);

        if (!price || price <= 0) {
            alert("Please enter a valid price.");
            return;
        }

        const prices = getVegetablePrices();
        prices[vegetable] = price;

        localStorage.setItem(
            "vendoraVegetablePrices",
            JSON.stringify(prices)
        );

        priceInput.value = "";
        displayVegetablePrices();

        alert(vegetable + " price saved successfully!");
    });
}

if (document.getElementById("manage-prices-button")) {
    document.getElementById("manage-prices-button")
        .addEventListener("click", function () {
            document.getElementById("dashboard-page").hidden = true;
            document.getElementById("billing-page").hidden = true;
            document.getElementById("sales-history-page").hidden = true;
            pricePage.hidden = false;

            displayVegetablePrices();
        });
}

if (priceBackButton) {
    priceBackButton.addEventListener("click", function () {
        pricePage.hidden = true;
        document.getElementById("dashboard-page").hidden = false;
    });
}


// ===== AUTOMATIC VEGETABLE PRICE LOADING =====

const vegetableSelect = document.getElementById("vegetable-name");
const vegetablePriceInput = document.getElementById("vegetable-price");

function loadSavedVegetablePrice() {
    const savedPrices = JSON.parse(
        localStorage.getItem("vendoraVegetablePrices") || "{}"
    );

    const selectedName = vegetableSelect.value;

    if (savedPrices[selectedName] !== undefined) {
        vegetablePriceInput.value = savedPrices[selectedName];
    } else {
        vegetablePriceInput.value = "";
    }
}

vegetableSelect.addEventListener("change", loadSavedVegetablePrice);
// ===== VENDORA VOICE RECOGNITION =====

const voiceButton = document.getElementById("voice-billing-button");
const voiceStatus = document.getElementById("voice-status");

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

if (voiceButton) {
    voiceButton.addEventListener("click", function () {

        if (!SpeechRecognition) {
            voiceStatus.textContent =
                "Voice recognition is not supported in this browser. Try Google Chrome.";
            return;
        }

        const recognition = new SpeechRecognition();

        recognition.lang = "en-IN";
        recognition.continuous = false;
        recognition.interimResults = false;

        voiceStatus.textContent = "Listening... Speak your vegetable order.";

        recognition.start();

        recognition.onresult = function (event) {

    const spokenText = event.results[0][0].transcript;
    const text = spokenText.toLowerCase();

    voiceStatus.textContent = "You said: " + spokenText;

    const vegetables = [
        "tomato", "onion", "potato", "carrot",
        "beans", "cabbage", "brinjal", "beetroot",
        "green chilli", "drumstick"
    ];

    const selectedVegetable = vegetables.find(function (vegetable) {
        return text.includes(vegetable);
    });

    const quantityMatch = text.match(
        /(\d+(?:\.\d+)?)\s*(kg|kilo|kilogram|kilograms|g|gram|grams)\b/
    );

    if (!selectedVegetable || !quantityMatch) {
        voiceStatus.textContent =
            "Please say something like: 2 kg onion.";
        return;
    }

    let weight = Number(quantityMatch[1]);
    const unit = quantityMatch[2];

    if (unit.startsWith("kg") || unit.startsWith("kilo")) {
        weight = weight * 1000;
    }

    const vegetableSelect =
        document.getElementById("vegetable-name");

    const weightInput =
        document.getElementById("vegetable-weight");

    vegetableSelect.value =
        selectedVegetable.charAt(0).toUpperCase() +
        selectedVegetable.slice(1);

    vegetableSelect.dispatchEvent(new Event("change"));

    weightInput.value = weight;

    voiceStatus.textContent =
        "Vegetable and weight filled. Checking saved price...";

    document.getElementById("add-vegetable-button").click();
};

        recognition.onerror = function () {
            voiceStatus.textContent =
                "Could not recognize your voice. Please try again.";
        };

        recognition.onend = function () {
            voiceButton.textContent = "🎙️ Start Voice Billing";
        };

        voiceButton.textContent = "Listening...";
    });
}

// ===== SHOP PROFILE NAVIGATION =====

const shopProfileButton =
    document.getElementById("shop-profile-button");

const shopProfilePage =
    document.getElementById("shop-profile-page");

const shopProfileBack =
    document.getElementById("shop-profile-back");

if (shopProfileButton) {
    shopProfileButton.addEventListener("click", function () {

        document.getElementById("dashboard-page").hidden = true;
        document.getElementById("billing-page").hidden = true;
        document.getElementById("sales-history-page").hidden = true;
        document.getElementById("prices-page").hidden = true;

        shopProfilePage.hidden = false;
    });
}

if (shopProfileBack) {
    shopProfileBack.addEventListener("click", function () {

        shopProfilePage.hidden = true;
        document.getElementById("dashboard-page").hidden = false;
    });
}

// ===== SHOP PHOTO PREVIEW =====

const shopPhotoInput = document.getElementById("shop-photo");
const shopPhotoPreview = document.getElementById("shop-photo-preview");

if (shopPhotoInput) {
    shopPhotoInput.addEventListener("change", function () {

        const file = shopPhotoInput.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select an image file.");
            return;
        }

        const imageURL = URL.createObjectURL(file);

        shopPhotoPreview.innerHTML = "";

        const image = document.createElement("img");
        image.src = imageURL;
        image.alt = "Shop photo preview";

        image.style.width = "200px";
        image.style.height = "150px";
        image.style.objectFit = "cover";
        image.style.borderRadius = "10px";
        image.style.marginTop = "10px";

        shopPhotoPreview.appendChild(image);
    });
}

// ===== SAVE VENDORA SHOP PROFILE =====

const saveShopProfileButton =
    document.getElementById("save-shop-profile");

if (saveShopProfileButton) {

    saveShopProfileButton.addEventListener("click", function () {

        const shopName = document.getElementById("shop-name").value.trim();
        const shopType = document.getElementById("shop-type").value;
        const shopAddress = document.getElementById("shop-address").value.trim();

        const photoInput = document.getElementById("shop-photo");
        const status = document.getElementById("shop-profile-status");

        if (!shopName || !shopAddress) {
            status.textContent = "Please enter your shop name and address.";
            return;
        }

        const existingProfile = JSON.parse(
            localStorage.getItem("vendoraShopProfile") || "{}"
        );

        function saveProfile(photoData) {

            const shopProfile = {
                shopName: shopName,
                shopType: shopType,
                shopAddress: shopAddress,
                shopPhoto: photoData,
                latitude: document.getElementById("shop-latitude").value,
                longitude: document.getElementById("shop-longitude").value
            };

            try {
                localStorage.setItem(
                    "vendoraShopProfile",
                    JSON.stringify(shopProfile)
                );

                status.textContent = "Shop profile saved successfully!";

            } catch (error) {
                status.textContent =
                    "Photo is too large. Please choose a smaller image.";
            }
        }

        const selectedPhoto = photoInput.files[0];

        if (selectedPhoto) {

            const reader = new FileReader();

            reader.onload = function () {
                saveProfile(reader.result);
            };

            reader.onerror = function () {
                status.textContent = "Unable to read the selected photo.";
            };

            reader.readAsDataURL(selectedPhoto);

        } else {
            saveProfile(existingProfile.shopPhoto || "");
        }

    });

}

// ===== LOAD SAVED SHOP PROFILE =====

function loadSavedShopProfile() {

    const savedProfile = JSON.parse(
        localStorage.getItem("vendoraShopProfile") || "null"
    );

    if (!savedProfile) return;

    document.getElementById("shop-name").value =
        savedProfile.shopName || "";

    document.getElementById("shop-type").value =
        savedProfile.shopType || "Vegetable Shop";

    document.getElementById("shop-address").value =
        savedProfile.shopAddress || "";
        

document.getElementById("shop-latitude").value =
    savedProfile.latitude || "";

document.getElementById("shop-longitude").value =
    savedProfile.longitude || "";

const locationStatus =
    document.getElementById("location-status");

const mapLink =
    document.getElementById("shop-map-link");

if (savedProfile.latitude && savedProfile.longitude) {

    locationStatus.textContent =
        "Saved shop location loaded successfully!";

    mapLink.href =
        "https://www.google.com/maps?q=" +
        savedProfile.latitude + "," + savedProfile.longitude;

    mapLink.hidden = false;
}


    const preview = document.getElementById("shop-photo-preview");

    preview.innerHTML = "";

    if (savedProfile.shopPhoto) {

        const image = document.createElement("img");

        image.src = savedProfile.shopPhoto;
        image.alt = "Saved shop photograph";

        image.style.width = "200px";
        image.style.height = "150px";
        image.style.objectFit = "cover";
        image.style.borderRadius = "10px";
        image.style.marginTop = "10px";

        preview.appendChild(image);
    }
}

// Load saved details when opening Shop Profile

if (shopProfileButton) {
    shopProfileButton.addEventListener("click", loadSavedShopProfile);
}

// ===== VENDORA SHOP GPS LOCATION =====

const detectLocationButton =
    document.getElementById("detect-shop-location");

if (detectLocationButton) {

    detectLocationButton.addEventListener("click", function () {

        const locationStatus =
            document.getElementById("location-status");

        const latitudeInput =
            document.getElementById("shop-latitude");

        const longitudeInput =
            document.getElementById("shop-longitude");

        const mapLink =
            document.getElementById("shop-map-link");

        if (!navigator.geolocation) {
            locationStatus.textContent =
                "Location is not supported by this browser.";
            return;
        }

        locationStatus.textContent =
            "Detecting your shop location...";

        navigator.geolocation.getCurrentPosition(

            function (position) {

                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                latitudeInput.value = latitude;
                longitudeInput.value = longitude;

                mapLink.href =
                    "https://www.google.com/maps?q=" +
                    latitude + "," + longitude;

                mapLink.hidden = false;

                locationStatus.textContent =
                    "Shop location detected successfully!";

            },

            function (error) {

                if (error.code === 1) {
                    locationStatus.textContent =
                        "Location permission denied. Please allow location access.";
                } else if (error.code === 2) {
                    locationStatus.textContent =
                        "Unable to determine your location.";
                } else {
                    locationStatus.textContent =
                        "Location request timed out. Please try again.";
                }

            },

            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            }

        );

    });

}
