import Card from './components/Card';
import fotoPikachu from './assets/pikachu.png';
import fotoCharmander from './assets/charmander.png';
import fotoBulbasaur from './assets/bulbasaur.png';
import fotoSquirtle from './assets/Squirtle.png';
import fotoJigglypuff from './assets/Jigglypuff.png';
import fotoPsyduck from './assets/Psyduck.png';
import fotoVulpix from './assets/Vulpix.png';
import fotoZebstrika from './assets/zebtriska.png';
import fotoNidoran from './assets/nidoran.png';
import fotoMunna from './assets/munna.png';
function App() {
    const pokemons = [
        {
            id: 1,
            nome: 'Pikachu',
            tipo: 'Elétrico',
            imagem: fotoPikachu,
        },
        {
            id: 2,
            nome: 'Charmander',
            tipo: 'Fogo',
            imagem: fotoCharmander,
        },
        {
            id: 3,
            nome: 'Bulbasaur',
            tipo: 'Grama',
            imagem: fotoBulbasaur,
        },
        {},
        {
            id: 4,
            nome: 'Squirtle',
            tipo: 'Água',
            imagem: fotoSquirtle,
        },
        {
            id: 5,
            nome: 'Jigglypuff',
            tipo: 'Fada',
            imagem: fotoJigglypuff,
        },
        {
            id: 6,
            nome: 'Psyduck',
            tipo: 'Água',
            imagem: fotoPsyduck,
        },
        {
            id: 7,
            nome: 'Vulpix',
            tipo: 'Fogo',
            imagem: fotoVulpix,
        },
        {
            id: 8,
            nome: 'Zebstrika',
            tipo: 'Elétrico',
            imagem: fotoZebstrika,
        },
        {
            id: 9,
            nome: 'Nidoran',
            tipo: 'Veneno',
            imagem: fotoNidoran,
        },
        {
            id: 10,
            nome: 'Munna',
            tipo: 'Psíquico',
            imagem: fotoMunna,
        },
        {},
    ];
    return (
        <>
            <div>
                {pokemons.map((pokemon) => (
                    <Card
                        key={pokemon.id}
                        nome={pokemon.nome}
                        tipo={pokemon.tipo}
                        imagem={pokemon.imagem}
                    />
                ))}
            </div>
        </>
    );
}

export default App;
