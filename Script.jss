function addRecipe(){

let name=document.getElementById("recipeName").value;
let ingredients=document.getElementById("ingredients").value;
let steps=document.getElementById("steps").value;

if(name=="" || ingredients=="" || steps==""){
alert("Please fill all fields");
return;
}

let recipeDiv=document.createElement("div");
recipeDiv.className="recipe";

recipeDiv.innerHTML=`
<h3>${name}</h3>
<p><b>Ingredients:</b> ${ingredients}</p>
<p><b>Steps:</b> ${steps}</p>
`;

document.getElementById("recipeList").appendChild(recipeDiv);

document.getElementById("recipeName").value="";
document.getElementById("ingredients").value="";
document.getElementById("steps").value="";
}