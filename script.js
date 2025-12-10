let states = null

let itenary = {
    
}

async function fetchStateCities() {
    const fetchStates = await fetch('data/statesCities.json')
    states = await fetchStates.json()
}

async function initState(selectedState) {
    await fetchStateCities()
    let sortedStates = Object.keys(states).sort()
    itenary.destination_state = sortedStates[0]
    let s = ''

    sortedStates.forEach((key) => {
        s += `<option value="${key}">${key}</option>`
    })

    selectedState.innerHTML = s
}


function handleStates() {
    let selectedState = document.querySelector('#stateSelect')
    initState(selectedState)

    selectedState.addEventListener('click', (e) => {
        let state = e.target.value
        handleCities(state)
        itenary.destination_state = state
    })
}

function handleCities(state) {
    let cityList = document.querySelector('#citySelect')
    cityList.style.pointerEvents = 'all'
    let sortedCity = [...states[state]].sort()
    let s = ''

    sortedCity.forEach((city) => {
        s += `<option value="${city}">${city}</option>`
    })

    cityList.innerHTML = s

    itenary.destination_city = sortedCity[0]

    cityList.addEventListener('change', (e) => {
        itenary.destination_city = e.target.value
    })
}

function handleDates() {
    let startDate = document.querySelector('.start-date')
    let endDate = document.querySelector('.end-date')

    startDate.addEventListener('change', (e) => {
        itenary.start_date = e.target.value
    })
    endDate.addEventListener('change', (e) => {
        itenary.end_date = e.target.value
    })
}

function handleReasonToTravel() {
    let reasonToStay = document.querySelector('#reason-to-stay')
    itenary.reason_for_stay = reasonToStay.value

    reasonToStay.addEventListener('change', (e) => {
        itenary.reason_for_stay = e.target.value
    })
}

function handleAloneOrGroup() {
    let aloneOrGroup = document.querySelector('#travel-alone-or-grp')
    itenary.travel_group = aloneOrGroup.value
    aloneOrGroup.addEventListener('change', (e) => {
        itenary.travel_group = e.target.value
    })
}

function handleStayType() {
    let stayType = document.querySelector('#type-of-stay')
    itenary.stay_type = stayType.value

    stayType.addEventListener('change', (e) => {
        itenary.stay_type = e.target.value
    })
}

function handleFoodPreferance() {
    let foodPreference = document.querySelector("#food-preferance")
    itenary.food_preference = foodPreference.value

    foodPreference.addEventListener('change', (e) => {
        itenary.food_preference = e.target.value
    })
}

handleFoodPreferance()
handleStayType()
handleAloneOrGroup()
handleReasonToTravel()
handleDates()
handleStates()

document.querySelector('.inputForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    console.log("Data Loading.. PLease wait");
    const rawData = await fetchItenary(itenary)
    try {
        let plan = JSON.parse(rawData)
        let para = document.querySelector('.output-para')
        let s =''
        plan.places_to_visit.forEach((place)=>{
            s += place.name
        })
        para.innerHTML = s
    }catch(e) {
        console.log("Error : ",e);
    }
    
})

async function fetchItenary(userData) {
    const fetchItenary = await fetch('http://127.0.0.1:5000/plan',
        {
            method: "POST",
            headers: { 'Content-Type': "application/json" },
            body: JSON.stringify(userData)
        }
    )
    const data = await fetchItenary.json()
    return data.plan
}