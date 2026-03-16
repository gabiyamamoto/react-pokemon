import styles from './Card.module.css';
import fotoIndefinido from '../assets/indefinido.png';

function Card({ nome = 'Não encontrado', imagem=fotoIndefinido, tipo='Indefinido'}) {
    return (
        <>
            <div className={styles.card}>
                <img className={styles['card-image']} src={imagem}></img>
                <h2 className={styles['card-title']}>{nome}</h2>
                <p className={styles['card-text']}>{tipo}</p>
            </div>
        </>
    );
}

export default Card;
