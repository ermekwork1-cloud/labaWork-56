import type {IngredientsState} from "../../Types";
import './Burger.css'

interface Props {
    ingredients: IngredientsState[];
    sum: number;
}

const Burger = ({ingredients, sum}: Props) => {

    const addBurger = ingredients.map((ingredient) => {
        const arrBurgers = []
        for (let i = 0; i < ingredient.count; i++) {
            arrBurgers.push(<div className={ingredient.name} key={crypto.randomUUID()}></div>)
        }
        return arrBurgers;
    })

    return (
        <div className="Burger">
            <div className="BreadTop">
                <div className="Seeds1"></div>
                <div className="Seeds2"></div>
            </div>
            {addBurger}
            <div className="BreadBottom"></div>
            <p>{sum} KGZ</p>
        </div>
    );
};

export default Burger;

;