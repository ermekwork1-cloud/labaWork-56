import './App.css'
import {useState} from "react";
import {ingredientsForBurger} from "./Constant.ts";
import type {IngredientsState} from "./Types";
import Ingredients from "./components/Ingredients/Ingredients.tsx";
import Burger from "./components/Burger/Burger.tsx";

const App = () => {
    const [ingredients, setIngredients] = useState<IngredientsState[]>([
        {name: 'Meat', count: 0,},
        {name: 'Cheese', count: 0,},
        {name: 'Salad', count: 0,},
        {name: 'bacon', count: 0,},
    ]);

    const addIngredients = (name: string) => {
        setIngredients(prevState => prevState.map(product => {
            if (product.name === name)
                return {
                    ...product,
                    count: product.count + 1,
                }
            return product
        }))
    }

    const removeIngredients = (name: string) => {
        setIngredients(prevState => prevState.map(product => {
            if (product.name === name && product.count > 0)
                return {
                    ...product,
                    count: product.count - 1,
                }
            return product
        }))
    }

    const sum = ingredients.reduce((acc, product) => {

        const ingredientPrice = ingredientsForBurger.find(ingredient => ingredient.name === product.name);

        if (!ingredientPrice) {
            return acc;
        }

        return acc + ingredientPrice.price * product.count;
    }, 30);

    return (
            <div className={'Container'}>
                <Ingredients
                    ingredients={ingredients}
                    addIngredient={addIngredients}
                    removeIngredient={removeIngredients}/>
                <Burger ingredients={ingredients} sum={sum}/>
            </div>
    )
};

export default App
