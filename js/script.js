const pricingCards = document.querySelectorAll(".pricing-card");

const monthlyBtn = document.getElementById("monthly-btn");
const annualBtn = document.getElementById("annual-btn");

const currencySelector = document.getElementById("currency");


let billingPeriod = "monthly";

let selectedCurrency = "PKR";



const exchangeRates = {

    USD: 280,

    GBP: 360

};





// ===============================
// FORMAT PRICE
// ===============================

function formatPrice(amount) {


    if(selectedCurrency === "PKR") {


        return `Rs ${Math.round(amount).toLocaleString()}`;


    }


    else if(selectedCurrency === "USD") {


        return `$${(amount / exchangeRates.USD).toFixed(2)}`;


    }


    else {


        return `£${(amount / exchangeRates.GBP).toFixed(2)}`;


    }


}






// ===============================
// UPDATE PRICES
// ===============================

function updatePrices() {


    pricingCards.forEach((card)=>{


        const monthlyPrice = Number(card.dataset.monthly);


        let displayPrice = monthlyPrice;

        let annualTotal = 0;




        if(billingPeriod === "annual") {


            annualTotal = monthlyPrice * 10;


            displayPrice = annualTotal / 12;


        }





        const priceValue = card.querySelector(".price-value");

        const annualText = card.querySelector(".annual-total");

        const savingBadge = card.querySelector(".saving-badge");




        priceValue.textContent = formatPrice(displayPrice);




        if(billingPeriod === "annual") {


            annualText.textContent =
            `Billed annually: ${formatPrice(annualTotal)}`;



            const saving = monthlyPrice * 2;


            savingBadge.textContent =
            `Save ${formatPrice(saving)}`;


        }


        else {


            annualText.textContent = "";

            savingBadge.textContent = "";


        }



    });



}






// ===============================
// MONTHLY
// ===============================

monthlyBtn.addEventListener("click",()=>{


    billingPeriod = "monthly";


    monthlyBtn.classList.add("active");

    annualBtn.classList.remove("active");



    monthlyBtn.setAttribute(
        "aria-pressed",
        "true"
    );


    annualBtn.setAttribute(
        "aria-pressed",
        "false"
    );



    updatePrices();


});







// ===============================
// ANNUAL
// ===============================

annualBtn.addEventListener("click",()=>{


    billingPeriod = "annual";


    annualBtn.classList.add("active");

    monthlyBtn.classList.remove("active");



    annualBtn.setAttribute(
        "aria-pressed",
        "true"
    );


    monthlyBtn.setAttribute(
        "aria-pressed",
        "false"
    );



    updatePrices();


});







// ===============================
// CURRENCY
// ===============================

currencySelector.addEventListener("change",(event)=>{


    selectedCurrency = event.target.value;


    updatePrices();


});






// INITIAL LOAD

updatePrices();