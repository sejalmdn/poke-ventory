async function getPokemonImages(pokemons) {
    try {
        const promises = pokemons.map(async (name) => {
            const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
            const data = await res.json();
            return data.sprites.front_default;
        });

        const ImageUrls = await Promise.all(promises);

        return ImageUrls;
    }
    catch (err) {
        console.log(`Error while fetching images from Poke Api: ${err}`);
        return [];
    }
    
}

module.exports = {getPokemonImages};