// Fixed values
let canadaTarget = 25000000;
let ukTarget = 20000000;

function calculateSavings(){

    let currentSavings = Number(document.getElementById("currentSavings").value);
    let monthlySavings = Number(document.getElementById("monthlySavings").value);
    let country = document.getElementById("country").value;

    let target;

    if(country === "Canada"){
        target = canadaTarget;
    }else{
        target = ukTarget;
    }

    let amountNeeded = target - currentSavings;

    let result = document.getElementById("result");
    let tracker = document.getElementById("tracker");

    tracker.innerHTML = "";

    // Prevent division by zero
    if(monthlySavings <= 0){
        result.innerHTML = "<p class='warning'>Monthly savings must be greater than zero.</p>";
        return;
    }

    // Already enough
    if(amountNeeded <= 0){

        result.innerHTML = `
        <h3>You don ready! Japa don land.</h3>
        <p>Target: ₦${target.toLocaleString()}</p>
        <p>Your Savings: ₦${currentSavings.toLocaleString()}</p>
        `;

        return;
    }

    let months = Math.ceil(amountNeeded / monthlySavings);

    let message = "";

    if(months <= 12){
        message = "Feasible within a year!";
    }else{
        message = "You need more time and more hustle.";
    }

    result.innerHTML = `
        <p><strong>Country:</strong> ${country}</p>
        <p><strong>Target:</strong> ₦${target.toLocaleString()}</p>
        <p><strong>Amount Needed:</strong> ₦${amountNeeded.toLocaleString()}</p>
        <p><strong>Estimated Months:</strong> ${months}</p>
        <p class="success">${message}</p>
    `;

    // Task B Loop
    let runningSavings = currentSavings;

    for(let month = 1; month <= 60; month++){

        runningSavings += monthlySavings;

        tracker.innerHTML += `
        <p>Month ${month}: ₦${runningSavings.toLocaleString()}</p>
        `;

        if(runningSavings >= target){

            tracker.innerHTML += `
            <h3 class="success">
            🎉 Target reached in ${month} month(s)! You don ready! Japa don land.
            </h3>
            `;

            break;
        }

        if(month === 60 && runningSavings < target){

            tracker.innerHTML += `
            <h3 class="warning">
            Target was not reached within 60 months.
            </h3>
            `;
        }
    }

}