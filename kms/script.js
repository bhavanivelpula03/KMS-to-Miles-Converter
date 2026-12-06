
const convertBtn = document.getElementById("convertBtn");

const km = document.getElementById("km");

const result = document.getElementById("result");

convertBtn.addEventListener("click", function() {

    const kmValue = Number(km.value);

    if (km.value === "" || kmValue < 0) {
        alert("Please enter a valid distance!");
    }
    else {

        const miles = kmValue * 0.621371;

        result.textContent = kmValue + " KM = " +
        miles.toFixed(2) + " Miles";

    }

});
