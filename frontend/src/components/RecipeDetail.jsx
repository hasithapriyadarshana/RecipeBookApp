import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const RecipeDetail = () => {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);

    useEffect(() => {
        axios.get(`/api/recipes/${id}`)
            .then(res => setRecipe(res.data))
            .catch(err => console.log(err));
    }, [id]);

    if (!recipe) return <p>Loading...</p>;

    return (
        <div>
            <h2>{recipe.title}</h2>
            <p>{recipe.description}</p>
            <p>Cooking Time: {recipe.cookingTime}</p>
            <h3>Ingredients</h3>
            <ul>
                {recipe.ingredients.map((item, idx) => <li key={idx}>{item}</li>)}
            </ul>
            <h3>Instructions</h3>
            <ol>
                {recipe.instructions.map((item, idx) => <li key={idx}>{item}</li>)}
            </ol>
            <Link to="/">Back</Link>
        </div>
    );
};

export default RecipeDetail;
