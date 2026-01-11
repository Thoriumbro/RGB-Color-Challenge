const randomColor = () => {
    let red= Math.floor(Math.random()* 256);
    let green= Math.floor(Math.random()* 256);
    let blue= Math.floor(Math.random()* 256);
    return `rgb(${red}, ${green}, ${blue})`;
};
let buttons= document.querySelectorAll(".colourbox");

buttons.forEach(element => {
    element.style.backgroundColor = randomColor();
});

const luckyColor=()=>{
    let random_int= Math.floor(Math.random()*6);
    let color= getComputedStyle(buttons[random_int]).backgroundColor;
    return color;
};

let ans= luckyColor();
let show= document.querySelector("#msg");
let question_color= document.querySelector("h4")
question_color.innerText= `${ans}`

let winning=()=>{
    buttons.forEach(element=>{
        element.style.backgroundColor= ans;
    })
}

function game(ans){
    buttons.forEach(element =>{
        element.addEventListener("click", () => {
            let currentColor = getComputedStyle(element).backgroundColor;
            if (currentColor === ans) {
                buttons.forEach(btn => {
                    btn.disabled= true;
                });

                show.innerText= "🎉 You won!";
                document.querySelector(".msg-container").style.display = "block";
                winning();
            } else {
                show.innerText= "❌ Try again!";
                document.querySelector(".msg-container").style.display = "block";
            }
        });
    })
}

game(ans);
