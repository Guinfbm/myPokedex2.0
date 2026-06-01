const pokemonName = document.querySelector('.Pokemon-name');
const pokemonImage = document.querySelector('.pokemon');
const pokemonNumber = document.querySelector('.pokemon-number');
const pokemonInput = document.querySelector('.input-search');

const searchPokemon = document.querySelector('.form');
const inputPokemon = document.querySelector('.input-search');


const fetPokemon = async (pokemon)=> {
    const ApiResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
    if (ApiResponse.status === 200) {
        const ApiResponseJson = await ApiResponse.json();
        return ApiResponseJson;
    } else {
        pokemonName.innerHTML = 'Not found';
        pokemonImage.src = '';
        pokemonNumber.innerHTML = '';
    }
}

const renderPokemon = async (pokemon) => {

    pokemonName.innerHTML = 'Loading...'; 

    const data = await fetPokemon(pokemon);
    if (data) {
        pokemonName.innerHTML = data.name;
        pokemonImage.src = data['sprites']['versions']['generation-v']['black-white']['animated']['front_default'];
        pokemonNumber.innerHTML = data.id;
    } else {
        pokemonName.innerHTML = 'Not found';
        pokemonImage.src = '';
        pokemonNumber.innerHTML = '';
    }
}

function changePokemon(value) {
    const currentPokemon = parseInt(pokemonNumber.innerHTML);
    const newPokemon = currentPokemon + value;
    renderPokemon(newPokemon);
}

searchPokemon.addEventListener('submit', (event) => {
    event.preventDefault();
    
    renderPokemon(inputPokemon.value.toLowerCase());
    inputPokemon.value = '';
});

renderPokemon('25');