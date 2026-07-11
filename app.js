
let url = "https://dummyjson.com/recipes";
// fetch(url).then((res)=>{
//    return res.json()
// }).then((data) => {
//     console.log(data.recipes)
// });

// for(let i = 0; i<100; i++){
// console.log(i)
// }

// finalRecipes = []

// async function getData() {
//     const { recipes } = await fetch(url).then(url).then((res) => res.json());
//     const final = await data.json()
//     console.log(data.recipes);
// }
// getData()

// finalRecipes = []

// async function getData(){
//     let responce = await fetch('https://dummyjson.com/recipes');
//     let data = await responce.json()
//     // console.log(data.recipes)
//     const recipes = data.recipes

//     for(let i = 0; i < recipes.length; i++){
//         console.log(recipes[i].products)
//     finalRecipes.push(...recipes[i].products)
//      }

//  }
// getData()

// setTimeout(() => {
//      for(let i = 0; i<finalRecipes.length; i++){
//          console.log(finalRecipes[i])
//     }
//  },2000)


// let finalRecipes = [];

// async function getData() {
//     let response = await fetch("https://dummyjson.com/recipes");
//     let data = await response.json();

//     const recipes = data.recipes;

//     for (let i = 0; i < recipes.length; i++) {
//         console.log(recipes[i].name);
//         finalRecipes.push(recipes[i].name);
//     }

//     console.log(finalRecipes);
// }

// getData();

// setTimeout(() => {
//     for (let i = 0; i<finalRecipes.length; i++){
// console.log(finalRecipes)
// }
//     },2000)


const loader = document.querySelector(".loader")

console.log(loader)


// function hideLoder(){
// loader.className = "hide"
// }
function hideLoader() {
    loader.classList.add("hide");
}
// showLoader()




let finalRecipes = [];

async function getData() {
    let response = await fetch("https://dummyjson.com/recipes");
    let data = await response.json();

    const recipes = data.recipes;

    for (let i = 0; i < recipes.length; i++) {
        finalRecipes.push(recipes[i]);
    }

    // console.log(finalRecipes);
}

getData();


setTimeout(() => {
        hideLoader()

    for (let i= 0; i <finalRecipes.length; i++){
    console.log(finalRecipes[i]);
main.innerHTML += `<div class="card" style="width: 25rem;">
  <img src="${finalRecipes[i].image}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">${finalRecipes[i].name}</h5>
    <p class="card-text">${finalRecipes[i].cuisine
}</p>
  </div>
</div>`

    }


}, 2000);

