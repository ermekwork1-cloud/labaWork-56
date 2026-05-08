import {ingredientsForBurger} from "../../Constant.ts";
import type {IngredientsState} from "../../Types";
import './ingredients.css'

interface Props {
    ingredients: IngredientsState[];
    addIngredient: (name: string) => void;
    removeIngredient: (name: string) => void;
}


const Ingredients = ({ingredients, addIngredient, removeIngredient}: Props) => {
    return (
        <div className='Ingredients'>
            {ingredientsForBurger.map(ingredient => {
                const totalIngredient = ingredients.find(product => {
                    return (product.name === ingredient.name)
                });

                return (
                    <div className={'Products'} key={ingredient.id}>
                        <img src={ingredient.image} alt={ingredient.name}
                             onClick={() => addIngredient(ingredient.name)}/>
                        <p>{ingredient.name}: Price = {ingredient.price}</p>
                        <p>X:{totalIngredient?.count}</p>
                        <button className={'Button'} onClick={() => removeIngredient(ingredient.name)}>Delete
                        </button>
                    </div>
                )
            })}
        </div>
    );
};

export default Ingredients;