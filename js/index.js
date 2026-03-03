let button = document.querySelector("#icon-mode");
let myDarkMode = localStorage.getItem("DarkMode");

const enableDarkMode = () => {
    document.body.classList.add("dark");
    button.innerHTML = '<i class="fa-regular fa-sun"></i>';
    localStorage.setItem("DarkMode", "enable");
};

const disableDarkMode = () => {
    document.body.classList.remove("dark");
    button.innerHTML = '<i class="fa-regular fa-moon"></i>';
    localStorage.setItem("DarkMode", null);
};

if (myDarkMode == "enable") {
    enableDarkMode();
}

const toggleMode = () => {
    let myDarkMode = localStorage.getItem("DarkMode");
    if (myDarkMode == "enable") {
        disableDarkMode();
    } else {
        enableDarkMode();
    }
};

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    header.classList.add("fixed");
  } else {
    header.classList.remove("fixed");
  }
});



button.addEventListener("click", toggleMode);

const btn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const menu = document.getElementById("mobileMenu");

btn.onclick = (e) => {
    e.stopPropagation();
    menu.classList.toggle("active");
    console.log('menu kliklendi');

}

closeBtn.onclick = () => {
    menu.classList.remove("active");
}

const productsData = {
  running: [
    { img: "./css/img/photo-1542291026-7eec264c27ff.jpg", title: "Running", desc: "Velocity Runner" },
    { img: "./css/img/photo-1606107557195-0e29a4b5b4aa.jpg", title: "Running", desc: "Speed Max" },
    { img: "./css/img/photo-1562183241-b937e95585b6.jpg", title: "Running", desc: "Cloud 9 Recovery"}
  ],
  sneakers: [
    { img: "./css/img/photo-1549298916-b41d501d3772.jpg", title: "Sneakers", desc: "Street Classic" },
    { img: "./css/img/photo-1463100099107-aa0980c362e6.jpg", title: "Sneakers", desc: "Urban Pro" },
    { img: "./css/img/photo-1584735175315-9d5df23860e6.jpg", title: "Sneakers", desc: "Court Legacy Low"}
  ],
  basketball: [
    { img: "./css/img/photo-1579338559194-a162d19bf842.jpg", title: "Basketball", desc: "Court X" },
    { img: "./css/img/photo-1600185365926-3a2ce3cdb9eb.jpg", title: "Basketball", desc: "Dunk Master" },
    { img: "./css/img/photo-1604671801908-6f0c6a092c05.jpg", title: "Basketball", desc: "Slip-On Lounge"}
  ]
};

const buttons = document.querySelectorAll(".tab-btn");
const productsContainer = document.getElementById("product");

function renderProducts(category) {
  productsContainer.innerHTML = "";

  productsData[category].forEach(item => {
    productsContainer.innerHTML += `
      <div class="product-card">
        <img src="${item.img}">
        <span>${item.title}</span>
        <h3>${item.desc}</h3>
      </div>
    `;
  });
}

renderProducts("running"); // ilk açılış

buttons.forEach(button => {
  button.addEventListener("click", () => {

    buttons.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    const category = button.dataset.tab;
    renderProducts(category);
  });
});

const backToTopBtn = document.createElement('button');
backToTopBtn.id = 'backToTop';
backToTopBtn.textContent = 'Back To Top';

document.body.appendChild(backToTopBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) { 
        backToTopBtn.style.display = 'block';
    } else {
        backToTopBtn.style.display = 'none';
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

});
