let button1 = document.getElementById("b1");
let para1 = document.getElementById("p1")
// let img1 = document.getElementById("q1");

let isOpen = false;

button1.addEventListener("click", ()=>{
    if(!isOpen){
        para1.textContent = `Frontend Mentor offers realistic coding challenges to help developers improve their 
        frontend coding skills with projects in HTML, CSS, and JavaScript. It's suitable for 
        all levels and ideal for portfolio building.`;
        button1.innerHTML = `<img src="./assets/images/icon-minus.svg" alt="minus">`;

        isOpen = true;
    } 
    else{
        para1.textContent = "";
        button1.innerHTML = `<img src="./assets/images/icon-plus.svg" alt="plus">`;

        isOpen = false;
    }
});
    

let button2 = document.getElementById("b2");
let para2 = document.getElementById("p2")
button2.addEventListener("click", ()=>{
    if(!isOpen){
        para2.textContent = `Yes, Frontend Mentor offers both free and premium coding challenges, with the free 
        option providing access to a range of projects suitable for all skill levels.`;
        button2.innerHTML = `<img src="./assets/images/icon-minus.svg" alt="minus">`;

        isOpen = true;
    } 
    else{
        para2.textContent = "";
        button2.innerHTML = `<img src="./assets/images/icon-plus.svg" alt="plus">`;

        isOpen = false;
    }
});

let button3 = document.getElementById("b3");
let para3 = document.getElementById("p3")
button3.addEventListener("click", ()=>{
    if(!isOpen){
        para3.textContent = `Yes, you can use projects completed on Frontend Mentor in your portfolio. It's an excellent
         way to showcase your skills to potential employers!`;
        button3.innerHTML = `<img src="./assets/images/icon-minus.svg" alt="minus">`;

        isOpen = true;
    } 
    else{
        para3.textContent = "";
        button3.innerHTML = `<img src="./assets/images/icon-plus.svg" alt="plus">`;

        isOpen = false;
    }
});
let button4 = document.getElementById("b4");
let para4 = document.getElementById("p4")
button4.addEventListener("click", ()=>{
    if(!isOpen){
        para4.textContent = `The best place to get help is inside Frontend Mentor's Discord community. There's a help 
  channel where you can ask questions and seek support from other community members.`;
        button4.innerHTML = `<img src="./assets/images/icon-minus.svg" alt="minus">`;

        isOpen = true;
    } 
    else{
        para4.textContent = "";
        button4.innerHTML = `<img src="./assets/images/icon-plus.svg" alt="plus">`;

        isOpen = false;
    }
});

