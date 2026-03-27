const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

burger.addEventListener("click", () => {
menu.classList.toggle("active");
});


const product = document.querySelector(".products");

function getAllproduct() {
    fetch('https://69b78bfcffbcd0286095717b.mockapi.io/api/techome/product')
        .then(res => res.json())
        .then(data => {
            data.forEach(item => {
                product.innerHTML += `
                <div class="card">
                    <div class="discount">-${item.discount}%</div>
                    <img src="${item.image}" alt="product">
                    <div class="card-body">
                        <h3>${item.title}</h3>
                        <p class="category">${item.category}</p>
                        <div class="price">$${item.price}</div>
                        
                            <div class="btn-group">
                                <button class="wishlist"><i class="fa-regular fa-heart"></i></button>
                                <button><i class="fa-solid fa-cart-shopping"></i></button>
                            </div>
                    </div>
                </div>
                `
            });
        });
}

getAllproduct();

//sebete elave etmek

//categorylere gore filterlemek

let categoryList = document.querySelector(".Category ul");
let productList = document.querySelector(".products");

let data = [];

// 🔥 1. DATA ÇƏK (ƏSAS HİSSƏ)
fetch('https://69b78bfcffbcd0286095717b.mockapi.io/api/techome/product')
  .then(res => res.json())
  .then(res => {
    data = res;

    renderProducts(data);   // hamısını göstər
    getCategory();          // category-ləri yarat
  });


// 🔹 2. CATEGORY YARAT
function getCategory() {

  // unique category
  let unique = [...new Set(data.map(item => item.category))];

  categoryList.innerHTML = `<li onclick="filterData('all')">All</li>`;

  unique.forEach(cat => {
    categoryList.innerHTML += `
      <li onclick="filterData('${cat}')">${cat}</li>
    `;
  });
}


// 🔹 3. RENDER
function renderProducts(arr) {
  productList.innerHTML = arr.map(item => `
                <div class="card">
                    <div class="discount">-${item.discount}%</div>
                    <img src="${item.image}" alt="product">
                    <div class="card-body">
                        <h3>${item.title}</h3>
                        <p class="category">${item.category}</p>
                        <div class="price">$${item.price}</div>
                        
                            <div class="btn-group">
                                <button class="wishlist"><i class="fa-regular fa-heart"></i></button>
                                <button><i class="fa-solid fa-cart-shopping"></i></button>
                            </div>
                    </div>
                </div>
                `
  ).join('');
}


// 🔹 4. FILTER (ƏN VACİB)
function filterData(category) {

  if (category === "all") {
    renderProducts(data);
    return;
  }

  let filtered = data.filter(item => 
    item.category === category
  );

  renderProducts(filtered);
}