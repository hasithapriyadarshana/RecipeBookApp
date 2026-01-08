import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const RecipeForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [recipe, setRecipe] = useState({
        title: '',
        description: '',
        ingredients: [''],
        instructions: [''],
        cookingTime: ''
    });

    useEffect(() => {
        if (id) {
            axios.get(`/api/recipes/${id}`)
                .then(res => setRecipe(res.data))
                .catch(err => console.log(err));
        }
    }, [id]);

    const handleChange = (e) => {
        setRecipe({ ...recipe, [e.target.name]: e.target.value });
    };

    const handleArrayChange = (index, value, field) => {
        const updated = [...recipe[field]];
        updated[index] = value;
        setRecipe({ ...recipe, [field]: updated });
    };

    const handleAddItem = (field) => {
        setRecipe({ ...recipe, [field]: [...recipe[field], ''] });
    };

    const handleRemoveItem = (index, field) => {
        const updated = [...recipe[field]];
        updated.splice(index, 1);
        setRecipe({ ...recipe, [field]: updated });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (id) {
            axios.put(`/api/recipes/${id}`, recipe)
                .then(() => navigate('/'))
                .catch(err => console.log(err));
        } else {
            axios.post(`/api/recipes`, recipe)
                .then(() => navigate('/'))
                .catch(err => console.log(err));
        }
    };

    return (
        <div>
            <h2>{id ? 'Edit' : 'Create'} Recipe</h2>
            <form onSubmit={handleSubmit}>
                <input name="title" placeholder="Title" value={recipe.title} onChange={handleChange} required />
                <input name="description" placeholder="Description" value={recipe.description} onChange={handleChange} required />
                <input name="cookingTime" placeholder="Cooking Time" value={recipe.cookingTime} onChange={handleChange} required />

                <h3>Ingredients</h3>
                {recipe.ingredients.map((item, index) => (
                    <div key={index}>
                        <input value={item} onChange={(e) => handleArrayChange(index, e.target.value, 'ingredients')} required />
                        <button type="button" onClick={() => handleRemoveItem(index, 'ingredients')}>Remove</button>
                    </div>
                ))}
                <button type="button" onClick={() => handleAddItem('ingredients')}>Add Ingredient</button>

                <h3>Instructions</h3>
                {recipe.instructions.map((item, index) => (
                    <div key={index}>
                        <input value={item} onChange={(e) => handleArrayChange(index, e.target.value, 'instructions')} required />
                        <button type="button" onClick={() => handleRemoveItem(index, 'instructions')}>Remove</button>
                    </div>
                ))}
                <button type="button" onClick={() => handleAddItem('instructions')}>Add Instruction</button>

                <button type="submit">{id ? 'Update' : 'Create'} Recipe</button>
            </form>
        </div>
    );
};

export default RecipeForm;
