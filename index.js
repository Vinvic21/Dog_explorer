async function fetchBreeds() {
    const list = document.getElementById('breed-list');
     
    list.innerHTML = 'Unaita nani Nyang-anya...';

    try {
        const response = await fetch('https://dogapi.dog/api/v2/breeds');
        const data = await response.json();
         const breeds = data.data

          list.innerHTML = breeds
            .map(function (breed) {
                return `
                <div>
                    <h3>${breed.attributes.name}</h3>
                    <p>${breed.attributes.description}</p>
                    <p> Lifespan: ${breed.attributes.life.min} -${breed.attributes.life.max} years</p>
                    <p> Male weight: ${breed.attributes.male_weight.min} - ${breed.attributes.male_weight.max} kg</p>
                    <p> Female weight: ${breed.attributes.female_weight.min} - ${breed.attributes.female_weight.max} kg</p>
                </div>
                `

            })
            .join("");
    } catch (error) {
        list.innerHTML = 'Failed to load breeds';
        console.error('Error fetching breeds:', error);
    }
    
}
document.getElementById('load-breeds-btn').addEventListener('click', fetchBreeds);

async function fetchDogFacts() {
    const factsList = document.getElementById('fact-display');

    factsList.innerHTML = 'loading...';

    try{
        const response = await fetch('https://dogapi.dog/api/v2/facts');
        const data = await response.json();
        const facts = data.data;

        factsList.innerHTML = facts
        .map(function (fact){
            return `
            <div>
            <p> ${fact.attributes.body}</p>
            </div>`
        }).join("");
    }catch (error) {
        factsList.innerHTML = 'Failed to load facts';
        console.error('Error fetching facts:', error);
    }
}

document.getElementById('load-fact-btn').addEventListener('click', fetchDogFacts);

async function fetchGroups() {
    const groupsList = document.getElementById('group-list')

    groupsList.innerHTML = 'Nimejaa Ngorii!!!...';

    try {
        const response = await fetch('https://dogapi.dog/api/v2/groups');
        const data = await response.json();
        const groups = data.data;

        groupsList.innerHTML =groups
        .map(function (group){
            return `
            <div>
            <h3> ${group.attributes.name}</h3>
            <p> ${group.relationships.breeds.data}</p>
            </div>
            `
        }).join("")
    
    }catch (error){
        groupsList.innerHTML = 'Failed to load groups'
        console.error('Error fetching groups', error)

    }
}
document.getElementById('load-groups-btn').addEventListener('click', fetchGroups)

async function fetchBreedDetails() {
    const detailsList = document.getElementById('breed-info');

    detailsList.innerHTML = 'LOading...';
     
    try {
        const response = await fetch ('https://dogapi.dog/api/v2//breeds/');
        const data = response.json();
        const details = data.data;

        detailsList.innerHTML = details
        .map(function (detail){
            return `
            <div>
            <h2> ${detail.id}</h2>
            </div>
            `
        }).join('')


    } catch(errror) {
    detailsList.innerHTML = 'Failed to load breed details'
    console.log('error fetching details', error)
    }
}
document.getElementById('load-details-btn').addEventListener('click', fetchBreedDetails)