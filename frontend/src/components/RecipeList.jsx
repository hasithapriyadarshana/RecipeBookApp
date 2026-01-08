import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar';

const RecipeList = () => {
    const [recipes, setRecipes] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchRecipes = () => {
        axios.get(`/api/recipes?search=${searchTerm}`)
            .then(res => setRecipes(res.data))
            .catch(err => console.log(err));
    };

    useEffect(() => {
        fetchRecipes();
    }, [searchTerm]);

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this recipe?")) {
            axios.delete(`/api/recipes/${id}`)
                .then(() => fetchRecipes())
                .catch(err => console.log(err));
        }
    };

    return (
        <div>
            <h2>All Recipes</h2>
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <ul>
                {recipes.map(recipe => (
                    <li key={recipe._id}>
                        <Link to={`/recipes/${recipe._id}`}>{recipe.title}</Link> | 
                        <Link to={`/edit/${recipe._id}`}> Edit</Link> | 
                        <button onClick={() => handleDelete(recipe._id)}>Delete</button>
                    </li>
                ))}
            </ul>
            <Link to="/create">Add New Recipe</Link>
        </div>
    );
};

export default RecipeList;
