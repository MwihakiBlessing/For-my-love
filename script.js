// ===========================
// SCREEN NAVIGATION
// ===========================

const screens = document.querySelectorAll(".screen");

function showScreen(id) {
    screens.forEach(screen => screen.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

// ===========================
// BUTTONS
// ===========================

const startBtn = document.getElementById("startBtn");
const nextStory = document.getElementById("nextStory");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const continueBtn = document.getElementById("continueBtn");
const challengeBtn = document.getElementById("challengeBtn");
const promiseBtn = document.getElementById("promiseBtn");
const finishBtn = document.getElementById("finishBtn");

// ===========================
// WELCOME
// ===========================

startBtn.addEventListener("click", () => {

    showScreen("story");

});

// ===========================
// STORY
// ===========================

nextStory.addEventListener("click", () => {

    showScreen("meter");

    setTimeout(startLoveMeter,500);

});

// ===========================
// LOVE METER
// ===========================

function startLoveMeter(){

    const progress=document.getElementById("progressBar");
    const meterText=document.getElementById("meterText");

    progress.style.width="0%";

    let percentage=0;

    const messages=[

        "Finding the sweetest guy... ❤️",
        "Checking your smile... 😊",
        "Looking at your heart... 💖",
        "Calculating compatibility... 💕",
        "Perfect Match Found! 🥰"

    ];

    let message=0;

    const interval=setInterval(()=>{

        percentage++;

        progress.style.width=percentage+"%";

        if(percentage===20){

            meterText.innerHTML=messages[0];

        }

        if(percentage===40){

            meterText.innerHTML=messages[1];

        }

        if(percentage===60){

            meterText.innerHTML=messages[2];

        }

        if(percentage===80){

            meterText.innerHTML=messages[3];

        }

        if(percentage===100){

            meterText.innerHTML=messages[4];

            clearInterval(interval);

            setTimeout(()=>{

                showScreen("proposal");

            },2000);

        }

    },50);

}

// ===========================
// RUNAWAY NO BUTTON
// ===========================

const noTexts=[

"No 😅",

"Try Again 😂",

"Wrong Button ❤️",

"Think Again 🥹",

"You Can't Catch Me 🤭",

"Press YES 💖"

];

function moveNoButton(){

    const maxX=window.innerWidth-150;
    const maxY=window.innerHeight-100;

    const x=Math.random()*maxX;
    const y=Math.random()*maxY;

    noBtn.style.left=x+"px";
    noBtn.style.top=y+"px";

    noBtn.innerHTML=noTexts[Math.floor(Math.random()*noTexts.length)];

}

noBtn.addEventListener("mouseover",moveNoButton);

noBtn.addEventListener("click",moveNoButton);

noBtn.addEventListener("touchstart",moveNoButton);

// ===========================
// YES BUTTON
// ===========================

yesBtn.addEventListener("click",()=>{

    showScreen("celebration");

});

// ===========================
// CONTINUE
// ===========================

continueBtn.addEventListener("click",()=>{

    showScreen("challenge");

});

// ===========================
// LOVE SLIDER
// ===========================

const slider=document.getElementById("loveSlider");

const loveValue=document.getElementById("loveValue");

slider.addEventListener("input",()=>{

    loveValue.innerHTML=slider.value+"% ❤️";

});

// ===========================
// NEXT
// ===========================

challengeBtn.addEventListener("click",()=>{

    if(slider.value<100){

        alert("🥺 Please drag it all the way to 100%!");

        return;

    }

    showScreen("promise");

});

// ===========================
// PROMISE PAGE
// ===========================

promiseBtn.addEventListener("click",()=>{

    const boxes=document.querySelectorAll("#promise input");

    let checked=true;

    boxes.forEach(box=>{

        if(!box.checked){

            checked=false;

        }

    });

    if(!checked){

        alert("❤️ Please accept all the promises first.");

        return;

    }

    showScreen("certificate");

});

// ===========================
// FINISH
// ===========================

finishBtn.addEventListener("click",()=>{

    showScreen("ending");

});
// ===========================
// FLOATING HEARTS
// ===========================

const heartsContainer = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = ["❤️","💖","💕","💗","💘"][Math.floor(Math.random()*5)];

    heart.style.left = Math.random()*100 + "vw";
    heart.style.fontSize = (20 + Math.random()*30) + "px";
    heart.style.animationDuration = (5 + Math.random()*5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },10000);

}

setInterval(createHeart,400);

// ===========================
// SPARKLES
// ===========================

const sparkleContainer=document.getElementById("sparkles");

function createSparkle(){

    const sparkle=document.createElement("div");

    sparkle.classList.add("sparkle");

    sparkle.style.left=Math.random()*100+"vw";
    sparkle.style.top=Math.random()*100+"vh";

    sparkleContainer.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.remove();

    },2000);

}

setInterval(createSparkle,300);

// ===========================
// SIMPLE CONFETTI
// ===========================

function confetti(){

    for(let i=0;i<120;i++){

        const piece=document.createElement("div");

        piece.style.position="fixed";
        piece.style.left=Math.random()*100+"vw";
        piece.style.top="-20px";
        piece.style.width="10px";
        piece.style.height="10px";
        piece.style.background=`hsl(${Math.random()*360},100%,60%)`;
        piece.style.borderRadius="50%";
        piece.style.zIndex="9999";
        piece.style.transition="4s linear";

        document.body.appendChild(piece);

        setTimeout(()=>{

            piece.style.top="110vh";
            piece.style.transform=`rotate(${Math.random()*720}deg)`;

        },20);

        setTimeout(()=>{

            piece.remove();

        },4200);

    }

}

// ===========================
// UPDATE YES BUTTON
// ===========================

yesBtn.addEventListener("click",()=>{

    confetti();

});

// ===========================
// PERSONALIZE CERTIFICATE
// ===========================

const boyfriendName=document.getElementById("boyfriendName");

const hisName=prompt("Enter his name ❤️");

if(hisName && hisName.trim()!==""){

    boyfriendName.innerHTML=hisName;

}else{

    boyfriendName.innerHTML="My Love ❤️";

}

// ===========================
// ENDING HEART BURST
// ===========================

finishBtn.addEventListener("click",()=>{

    for(let i=0;i<30;i++){

        setTimeout(createHeart,i*100);

    }

});