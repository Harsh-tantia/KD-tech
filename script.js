let sidebar = document.querySelector(".sidebar");
let closeBtn = document.querySelector("#btn");
let searchBtn = document.querySelector(".bx-search");

closeBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    menuBtnChange();
})

searchBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    menuBtnChange();
})

function menuBtnChange() {
    if (sidebar.classList.contains("open")) {
        closeBtn.classList.replace("bx-menu", "bx-menu-alt-right");
    } else {
        closeBtn.classList.replace("bx-menu-alt-right", "bx-menu");
    }
}

menuBtnChange();

const mainImg = document.getElementById('main-dish-img');
const thumbs = document.querySelectorAll('.thumb');
let currentIndex = 0;

// Function to change image
function changeImage(index) {
    // 1. Remove active class from all thumbs
    thumbs.forEach(t => t.classList.remove('active'));
    
    // 2. Add active class to clicked thumb
    thumbs[index].classList.add('active');
    
    // 3. Fade out, change source, fade in
    mainImg.style.opacity = '0';
    setTimeout(() => {
        mainImg.src = thumbs[index].getAttribute('data-src');
        mainImg.style.opacity = '1';
    }, 300);
}

// Manual Click
thumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', () => {
        currentIndex = index;
        changeImage(index);
    });
});

// Automatic Change every 3 seconds
setInterval(() => {
    currentIndex++;
    if (currentIndex >= thumbs.length) {
        currentIndex = 0;
    }
    changeImage(currentIndex);
}, 3000);


document.addEventListener("DOMContentLoaded", () => {
    const pizza = document.querySelector('.main-pizza');

    pizza.addEventListener('click', () => {
        // 1. Remove wavy motion
        pizza.classList.remove('wavy');
        
        // 2. Add fast spin
        pizza.classList.add('fast-spin');

        // 3. After 2 seconds, go back to wavy
        setTimeout(() => {
            pizza.classList.remove('fast-spin');
            pizza.classList.add('wavy');
        }, 2000); 
    });
});

