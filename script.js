let states = null;

let itenary = {};


async function fetchStateCities() {
    const res = await fetch('data/statesCities.json');
    states = await res.json();
}

async function initState(selectedState) {
    await fetchStateCities();
    const sortedStates = Object.keys(states).sort();

    itenary.destination_state = sortedStates[0];

    selectedState.innerHTML = sortedStates
        .map(s => `<option value="${s}">${s}</option>`)
        .join("");
}

function handleStates() {
    const stateSelect = document.querySelector('#stateSelect');
    initState(stateSelect);

    stateSelect.addEventListener('change', (e) => {
        const state = e.target.value;
        handleCities(state);
        itenary.destination_state = state;
    });
}

function handleCities(state) {
    const citySelect = document.querySelector('#citySelect');
    citySelect.style.pointerEvents = 'all';

    const sortedCity = [...states[state]].sort();

    citySelect.innerHTML = sortedCity
        .map(c => `<option value="${c}">${c}</option>`)
        .join("");

    itenary.destination_city = sortedCity[0];

    citySelect.addEventListener('change', e => {
        itenary.destination_city = e.target.value;
    });
}

function handleDates() {
    document.querySelector('.start-date').addEventListener('change', e => {
        itenary.start_date = e.target.value;
    });
    document.querySelector('.end-date').addEventListener('change', e => {
        itenary.end_date = e.target.value;
    });
}

function handleReasonToTravel() {
    const reason = document.querySelector('#reason-to-stay');
    itenary.reason_for_stay = reason.value;

    reason.addEventListener('change', e => {
        itenary.reason_for_stay = e.target.value;
    });
}

function handleAloneOrGroup() {
    const grp = document.querySelector('#travel-alone-or-grp');
    itenary.travel_group = grp.value;

    grp.addEventListener('change', e => {
        itenary.travel_group = e.target.value;
    });
}

function handleStayType() {
    const stay = document.querySelector('#type-of-stay');
    itenary.stay_type = stay.value;

    stay.addEventListener('change', e => {
        itenary.stay_type = e.target.value;
    });
}

function handleFoodPreferance() {
    const food = document.querySelector("#food-preferance");
    itenary.food_preference = food.value;

    food.addEventListener('change', e => {
        itenary.food_preference = e.target.value;
    });
}

handleFoodPreferance();
handleStayType();
handleAloneOrGroup();
handleReasonToTravel();
handleDates();
handleStates();

function disableUI() {
    document.querySelectorAll("select, input, button").forEach(el => {
        el.disabled = true;
    });
}

function enableUI() {
    document.querySelectorAll("select, input, button").forEach(el => {
        el.disabled = false;
    });
}

async function fetchItenary(userData) {
    const res = await fetch('http://127.0.0.1:5000/plan', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData)
    });

    const data = await res.json();
    return data.plan;
}

document.querySelector("#continueBtn").addEventListener("click", async () => {
    console.log("Fetching itinerary…");

    const btn = document.querySelector("#continueBtn");
    btn.textContent = "Loading…";

    disableUI();

    try {
        const rawResponse = await fetchItenary(itenary);
        let parsed = JSON.parse(rawResponse);

        console.log("FINAL API RESPONSE OBJECT:");
        console.log(parsed);

    } catch (err) {
        console.error("Error:", err);
    }

    btn.textContent = "CONTINUE";
    enableUI();
});


document.querySelector("#clearBtn").addEventListener("click", () => {
    document.querySelector("#tripForm").reset();
    itenary = {};
    console.log("Form cleared!");
});
