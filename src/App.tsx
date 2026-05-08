import './App.css'
import meatImage from './assets/photo_2026-05-06_17-00-53.jpg';
import cheeseImage from './assets/photo_2026-05-06_17-01-25.jpg';
import saladImage from './assets/photo_2026-05-06_17-01-31.jpg';
import baconImage from './assets/photo_2026-05-06_17-01-35.jpg';
import {useState} from "react";
interface IngredientsProps {
    name: string,
    price: number,
    image: string,
    id: string,
}

interface IngredientsState {
    name: string,
    count: number,
}

const ingredientsForBurger: IngredientsProps[] = [
    {name: 'Meat', price: 80, image: meatImage, id: crypto.randomUUID()},
    {name: 'Cheese', price: 50, image: cheeseImage, id: crypto.randomUUID()},
    {name: 'Salad', price: 10, image: saladImage, id: crypto.randomUUID()},
    {name: 'bacon', price: 60, image: baconImage, id: crypto.randomUUID()}
]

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

    const addBurger = ingredients.map((ingredient) => {
        const arrBurgers = []
        for (let i = 0; i < ingredient.count; i++) {
           arrBurgers.push(<div className={ingredient.name} key={crypto.randomUUID()}></div>)
        }
        return arrBurgers;
    })

    const sum = ingredients.reduce((acc, product) => {

        const ingredientPrice = ingredientsForBurger.find(ingredient => ingredient.name === product.name);

        if (!ingredientPrice) {
            return acc;
        }

        return acc + ingredientPrice.price * product.count;

    }, 30);

    return (
      <div className='Container'>
          <div className='Ingredients'>
              {ingredientsForBurger.map(ingredient => {
                  const totalIngredient = ingredients.find(product => {
                     return (product.name === ingredient.name)
                  });
                  return (
                      <div className={'Products'} key={ingredient.id}>
                          <img src={ingredient.image} alt={ingredient.name} onClick={() => addIngredients(ingredient.name)}/>
                          <p>{ingredient.name}: Price = {ingredient.price}</p>
                          <p>X:{totalIngredient?.count}</p>
                          <button className={'Button'} onClick={() => removeIngredients(ingredient.name)}>Delete</button>
                      </div>
                      )
              })}
          </div>
          <div className="Burger">
              <div className="BreadTop">
                  <div className="Seeds1"></div>
                  <div className="Seeds2"></div>
              </div>
              {addBurger}
              <div className="BreadBottom"></div>
              <p>{sum} KGZ</p>
          </div>
      </div>

  )
};

export default App
