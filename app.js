const express = require("express");
const axios = require("axios");
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

// Home page
app.get("/", (req, res) => {
  res.render("index");
});

// Get random cocktail
app.get("/cocktail", async (req, res) => {
  try {
    const response = await axios.get("https://www.thecocktaildb.com/api/json/v1/1/random.php");
    const cocktail = response.data.drinks[0];

    // Ingredients
    const ingredients = [];
    for (let i = 1; i <= 15; i++) {
      const ingredient = cocktail[`strIngredient${i}`];
      const measure = cocktail[`strMeasure${i}`];
      if (ingredient) ingredients.push(`${measure ? measure : ""} ${ingredient}`.trim());
    }

    res.render("result", {
      name: cocktail.strDrink,
      instructions: cocktail.strInstructions,
      image: cocktail.strDrinkThumb,
      ingredients: ingredients
    });
  } catch (error) {
    res.send("Oops! Could not fetch a cocktail. Try again.");
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
