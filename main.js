
const cards1 = document.querySelectorAll(".cube1");
const cards2 = document.querySelectorAll(".cube2");
const btn = document.querySelector(".button1");
const btn2 = document.querySelector(".button4")
const btnEasy = document.querySelector(".main-button1");
const btnHard = document.querySelector(".main-button2");
const button2 = document.querySelector(".button2");



function RandomColor (){
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    return randomColor;
}



function RGBrandomColor() {
    return `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
}

function setButton2Color() {
    button2.textContent = RGBrandomColor();
}

function setButton2Color() {
    const allCards = Array.from(cards1).concat(Array.from(cards2));
    const randomCard = allCards[Math.floor(Math.random() * allCards.length)];
    button2.textContent = randomCard.style.backgroundColor;
}


btn.addEventListener('click', () => {
    confirmRandomColor1();
    confirmRandomColor2();
    setButton2Color();
});


btnEasy.addEventListener('click', () => {
    const allCards = Array.from(cards1).concat(Array.from(cards2));
    const correctColor = button2.textContent;
    let correctCardIndex;
    let incorrectCard = [];

    allCards.forEach((card, index) => {
        if (card.style.backgroundColor === correctColor) {
            correctCardIndex = index;
        } else {
            incorrectCard.push(index);
        }
    });

    for (let i = 0; i < 3 && i < incorrectCard.length; i++) {
        allCards[incorrectCard[i]].style.display = 'none';
    }
});



btnHard.addEventListener('click', () => {
    const cubeCard1 = document.querySelector('.cube-card1');
    cubeCard1.style.display =  'flex', 'block'; 
});


  

function confirmRandomColor1(){
    cards1.forEach(card =>{
        card.style.backgroundColor = RandomColor();
        card.style.backgroundColorcolor = 'blue';
    });
}


function confirmRandomColor2(){
    cards2.forEach(card =>{
        card.style.backgroundColor = RandomColor();
        card.style.backgroundColorcolor = 'blue';  
    });
}


btn.addEventListener('click', () => {
    confirmRandomColor1();
    confirmRandomColor2();
    setButton2Color(); 
});


let clickCount = 0; 

btn2.addEventListener('click', () => {
    clickCount++; 
    confirmRandomColor1();
    confirmRandomColor2();
    setButton2Color();
    if (clickCount === 1) { 
        location.reload(); 
    }
});


const button3 = document.querySelector(".button3");

function CardClick(event) {
    const clickedCardColor = event.target.style.backgroundColor;
    const button2Color = button2.textContent;

    if (clickedCardColor === button2Color) {
        button3.textContent = "correct";
        button3.style.color = 'green'
    }
    else 
        {
            button3.textContent = "wrong";
            button3.style.color = 'red';
            event.target.remove();
        }
}

const cards = document.querySelectorAll(".cube1, .cube2");
cards.forEach(card => card.addEventListener("click", CardClick));













