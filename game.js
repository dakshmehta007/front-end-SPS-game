console.log("Welcome to Daksh Website")
let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const mess = document.querySelector("#mess");
let userscorepara = document.querySelector("#user-score");
let compscorepara = document.querySelector("#comp-score");

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const user = choice.getAttribute("id");
        playgame(user);
    });
});


const gencomp = () => {
    const choices = ["Rock", "Paper", "Scissor"];
    let num = Math.floor(Math.random() * 3);
    return choices[num];
};


const playgame = (userchoice) => {
    console.log("Your Was Clicked", userchoice);
    let compchoice = gencomp();
    console.log("Computer Was Clicked", compchoice);

    if (userchoice === compchoice) {
        console.log("The Game Was Draw");
        mess.innerText = "Game Was Draw";
        mess.style.backgroundColor = "#081b31";
    }
    else {
        let user = true;
        if (userchoice === "Rock") {
            user = compchoice === "Paper" ? false : true;
        }
        else if (userchoice === "Paper") {
            user = compchoice === "Rock" ? true : false;
        }
        else {
            user = compchoice === "Paper" ? true : false;
        }

        if (user === true) {
            userscore++;
            userscorepara.innerText = userscore;
            console.log("You Win The Game.");
            mess.innerText = "You Win!";
            mess.style.backgroundColor = "green";
        }
        else {
            compscore++;
            compscorepara.innerText = compscore;
            console.log("You Loss The Game.");
            mess.innerText = "You Loss!";
            mess.style.backgroundColor = "red";
        }
    }
};

