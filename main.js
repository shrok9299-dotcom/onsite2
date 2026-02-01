/* ================= SLIDER (OFFERS) ================= */

const offers = document.querySelector(".offers-items");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let index = 0;

function slide(to) {
    const total = offers.children.length;
    index = (index + to + total) % total;
    offers.style.transform = `translateX(-${index * 100}%)`;
}

next.onclick = () => slide(1);
prev.onclick = () => slide(-1);

// Auto slide
setInterval(() => slide(1), 5000);


/* ================= MENU ITEMS DATA ================= */

var menuItems = [
    {
        name: "LASAGNA CHEESE",
        price: "$18.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food1.png"
    },
    {
        name: "JUMBO CRAB SHRIMP",
        price: "$24.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food2.png"
    },
    {
        name: "COCKTAIL JUICE",
        price: "$12.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food3.png"
    },
    {
        name: "CAPO STEAK",
        price: "$60.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food4.png"
    },
    {
        name: "ORGANIC FRUIT SALAD",
        price: "$8.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food5.png"
    },
    {
        name: "CHEESE PIZZA",
        price: "$18.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food6.png"
    },
    {
        name: "KOFTA MEAT",
        price: "$40.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food7.jpeg"
    },
    {
        name: "SPANISH PIES",
        price: "$14.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food8.jpeg"
    },
    {
        name: "CHEESE TOAST",
        price: "$6.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food9.jpeg"
    },
    {
        name: "FRUIT SALAD",
        price: "$14.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food10.jpeg"
    },
    {
        name: "CHICKEN SHAWARMA",
        price: "$20.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food11.jpeg"
    },
    {
        name: "MEGA CHEESE PIZZA",
        price: "$30.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food12.jpeg"
    }
];


/* ================= GALLERY ================= */

// Elements
var BtnClose = document.getElementById("close");
var nextBtn = document.getElementById("next");
var prevBtn = document.getElementById("prev");
var BoxContainer = document.getElementById("boxContainer");
var boxItem = document.getElementById("boxItem");
var images = document.querySelectorAll(".img-gallery img");

// Convert NodeList to Array
var imagesArr = Array.from(images);
var currentIndex = 0;

// Show image in popup
function showImage(index) {
    boxItem.style.backgroundImage = `url(${imagesArr[index].src})`;
}

// Open popup on image click
imagesArr.forEach((img, i) => {
    img.addEventListener("click", function () {
        BoxContainer.style.display = "flex";
        currentIndex = i;
        showImage(currentIndex);
    });
});

// Close popup
BtnClose.addEventListener("click", function () {
    BoxContainer.style.display = "none";
});

// Next image
nextBtn.addEventListener("click", function () {
    currentIndex++;
    if (currentIndex === imagesArr.length) {
        currentIndex = 0;
    }
    showImage(currentIndex);
});

// Previous image
prevBtn.addEventListener("click", function () {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = imagesArr.length - 1;
    }
    showImage(currentIndex);
});

// Close when clicking outside image
BoxContainer.addEventListener("click", function (e) {
    if (e.target === BoxContainer) {
        BoxContainer.style.display = "none";
    }
});
