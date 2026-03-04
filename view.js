document.addEventListener("DOMContentLoaded",()=>{
    let recipeDetails=document.getElementById("recipeDetails");
    let allRecipes=JSON.parse(localStorage.getItem("allRecipes"));
    let recipeId=localStorage.getItem("recipeId");


    if(allRecipes && recipeId){
        let selectedRecipe=allRecipes.find((v)=>{
            return v.id==recipeId
        })
        if(selectedRecipe){
            // let rating=Math.floor(selectedRecipe.rating)
            recipeDetails.innerHTML=`
            <main>
            <div id="top">
            <img src="${selectedRecipe.image}"/>
            <div id="details">
            <h1>${selectedRecipe.name}</h1>
            <p><strong>Meal Type: </strong>${selectedRecipe.mealType}</p>
            <p><strong>Calories:</strong> ${selectedRecipe.caloriesPerServing}</p>
            <p><strong>Ingredients:</strong> ${selectedRecipe.ingredients}</p>
            <p><strong>Tags:</strong> ${selectedRecipe.tags}</p>
            <p><strong>Instructions:</strong> ${selectedRecipe.instructions}</p>
            <button id="b1">Add to Cart</button><button id="b2">Back to Home</button>
            </div>
            </div>
            <div id="bottom">
            <h1>Customer reviews</h1>
            <div id="review">
            <p><strong>Rating: </strong>${selectedRecipe.rating}${star(selectedRecipe.rating)}</p>
            <p><strong>Reviews: </strong>${selectedRecipe.reviewCount}</p>
            </div>
            </div>
            </main>`
            document.getElementById("b2").addEventListener("click",()=>{
                window.location.href="../ECOMMERECE SHOPPING WEBPAGE/home.html"
            });
            document.getElementById("b1").addEventListener("click",()=>{
                b1(selectedRecipe);
            })
        }
        }else{
            recipeDetails.innerHTML=`<p>Recipe Not Found....</p>`
        }
})
function star(rating){
    let star="";
    for(let i=1;i<=rating;i++){
        star+='⭐';
    }
    return star;
} 
function b1(recipe){
    let cart=JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(recipe)
    localStorage.setItem("cart",JSON.stringify(cart))
    alert("Product added to cart Successfully")
}