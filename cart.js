document.addEventListener("DOMContentLoaded",()=>{
    displayCart()
})
function displayCart(){
    let cart=JSON.parse(localStorage.getItem("cart")) || [];
    let cartContent=document.getElementById("cartContent");
    let totalPrice=document.getElementById("totalPrice");
    let totalBill=0;
    if(cart.length==0){
        cartContent.innerHTML=`Your cart is Empty.Start your Shopping..`
    }
    cart.map((recipe,i)=>{
        totalBill += Math.floor(recipe.servings*120);
        let newProd=document.createElement("div");
        newProd.setAttribute("class","recipe-info");
        newProd.innerHTML= `
        <div id="rec">
            <img src="${recipe.image}"/>
            <div id="main">
                <h3>${recipe.name}</h3>
                <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
                <p><strong>PrepTime:</strong> ${recipe.prepTimeMinutes}min</p>
                <p><strong>CookTime:</strong> ${recipe.cookTimeMinutes}min</p>
                <p><strong>Difficulty: </strong>${recipe.difficulty}</p>
                <p><strong>Tags: </strong>${recipe.tags}</p>
                <p><strong>Instructions: </strong>${recipe.instructions}</p>
                <p><strong>Servings: </strong>${recipe.servings}</p>
                <p><strong>Price: &#8377;</strong> ${Math.floor(recipe.servings*120)}</p>
            </div>
            <button id="remove" onclick="RemoveFromCart(${i})">Remove</button>
        </div>
        `;
        cartContent.append(newProd)   
    })
    totalPrice.innerHTML = `
        <div id="pay">
            <h3 id="totalPrice">Total Price:  &#8377;${totalBill}</h3>
            <button id="btn">Pay</button>
        </div>
        `
}
function RemoveFromCart(index){
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index,1)
    localStorage.setItem("cart",JSON.stringify(cart));
    location.reload()
}