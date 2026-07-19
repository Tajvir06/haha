/* ===================================================
   HAPPY BIRTHDAY BINNI
   SCRIPT.JS (PART 1)
=================================================== */

/* -------------------------
   SELECT ALL PAGES
-------------------------- */

const pages = document.querySelectorAll(".page");

function showPage(id){

    pages.forEach(page=>{
        page.classList.remove("active");
    });

    document
        .getElementById(id)
        .classList.add("active");

}

/* -------------------------
   START BUTTON
-------------------------- */

const startBtn=document.getElementById("startBtn");

startBtn.addEventListener("click",()=>{

    showPage("message");

    typeWriter();

    // Play music if available
    const music=document.getElementById("music");

    if(music){

        music.volume=.35;

        music.play().catch(()=>{});

    }

});


/* -------------------------
   NEXT BUTTONS
-------------------------- */

const nextButtons=document.querySelectorAll(".nextBtn");

nextButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        const next=button.dataset.next;

        showPage(next);

    });

});


/* -------------------------
   TYPEWRITER EFFECT
-------------------------- */

const message = `Hey Binni,

Happy 19th Birthday!! 🎉🎂

Today is all about celebrating you.

I could've wished you with a story or a post like everyone else...

But our friendship deserves something different.

So I made this little surprise just for you.

Thank you for every laugh,
every random conversation,
every plan,
and every memory we've made together.

I hope this year brings you happiness,
success, good health,
and countless beautiful memories.

Stay the amazing person you are.

Happy Birthday, Bestie! ❤️

— Tajvir`;

const typing=document.getElementById("typing");

let index=0;

function typeWriter(){

    typing.innerHTML="";

    index=0;

    clearInterval(window.typingInterval);

    window.typingInterval=setInterval(()=>{

        if(index<message.length){

            typing.innerHTML+=message.charAt(index);

            index++;

        }else{

            clearInterval(window.typingInterval);

        }

    },35);

}


/* -------------------------
   IMAGE SLIDER
-------------------------- */

const images=[

"images/1.jpg",
"images/2.jpg",
"images/3.jpg",
"images/4.jpg",
"images/5.jpg"

];

let current=0;

const slideImage=document.getElementById("slideImage");

function updateImage(){

    slideImage.style.opacity=0;

    setTimeout(()=>{

        slideImage.src=images[current];

        slideImage.style.opacity=1;

    },250);

}

document
.getElementById("next")
.addEventListener("click",()=>{

    current++;

    if(current>=images.length){

        current=0;

    }

    updateImage();

});


document
.getElementById("prev")
.addEventListener("click",()=>{

    current--;

    if(current<0){

        current=images.length-1;

    }

    updateImage();

});


/* -------------------------
   AUTO SLIDE
-------------------------- */

setInterval(()=>{

    if(document.getElementById("gallery").classList.contains("active")){

        current++;

        if(current>=images.length){

            current=0;

        }

        updateImage();

    }

},4000);


/* -------------------------
   FADE IMAGE
-------------------------- */

slideImage.onload=()=>{

    slideImage.style.transition=".6s";

};


/* -------------------------
   KEYBOARD SUPPORT
-------------------------- */

document.addEventListener("keydown",(e)=>{

    if(!document.getElementById("gallery").classList.contains("active"))
        return;

    if(e.key==="ArrowRight"){

        current++;

        if(current>=images.length){

            current=0;

        }

        updateImage();

    }

    if(e.key==="ArrowLeft"){

        current--;

        if(current<0){

            current=images.length-1;

        }

        updateImage();

    }

});
/* ===================================================
   SCRIPT.JS (PART 2A)
   SIMPLE CONFETTI ENGINE
=================================================== */

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const colors = [
    "#ff4d6d",
    "#ffd60a",
    "#4cc9f0",
    "#38b000",
    "#9d4edd",
    "#ff924c"
];

class Confetti {

    constructor() {

        this.x = Math.random() * canvas.width;
        this.y = -20;

        this.size = Math.random() * 8 + 5;

        this.speed = Math.random() * 3 + 2;

        this.angle = Math.random() * 360;

        this.spin = Math.random() * 8 - 4;

        this.color =
            colors[Math.floor(Math.random() * colors.length)];

    }

    update() {

        this.y += this.speed;

        this.angle += this.spin;

    }

    draw() {

        ctx.save();

        ctx.translate(this.x, this.y);

        ctx.rotate(this.angle * Math.PI / 180);

        ctx.fillStyle = this.color;

        ctx.fillRect(
            -this.size / 2,
            -this.size / 2,
            this.size,
            this.size
        );

        ctx.restore();

    }

}

function createConfetti(count = 180) {

    particles = [];

    for (let i = 0; i < count; i++) {

        particles.push(new Confetti());

    }

}

function animateConfetti() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach((particle) => {

        particle.update();

        particle.draw();

    });

    particles = particles.filter(
        p => p.y < canvas.height + 40
    );

    requestAnimationFrame(animateConfetti);

}
/* ===================================================
   SCRIPT.JS (PART 2B)
   CELEBRATION & CANDLE
=================================================== */

// Start confetti when celebration page opens
const celebrateButton = document.querySelector(
    '.nextBtn[data-next="celebration"]'
);

celebrateButton.addEventListener("click", () => {

    setTimeout(() => {

        createConfetti(220);

        animateConfetti();

    }, 500);

});


/* ===========================
   BLOW OUT CANDLE
=========================== */

const blowButton = document.getElementById("blowCandles");
const flame = document.querySelector(".flame");

blowButton.addEventListener("click", () => {

    flame.style.opacity = "0";

    flame.style.transform =
        "translateX(-50%) scale(.2)";

    blowButton.innerHTML = "🎉 Yay!";

    createConfetti(350);

});


/* ===========================
   EXTRA CONFETTI
=========================== */

setInterval(() => {

    if (
        document
        .getElementById("celebration")
        .classList.contains("active")
    ) {

        if (particles.length < 120) {

            particles.push(new Confetti());

        }

    }

}, 120);


/* ===========================
   SMALL POPUP
=========================== */

function birthdayPopup() {

    const popup = document.createElement("div");

    popup.innerHTML =
        "🎉 Happy 19th Birthday Binni! 🎂";

    popup.style.position = "fixed";
    popup.style.left = "50%";
    popup.style.top = "40%";
    popup.style.transform =
        "translate(-50%,-50%)";

    popup.style.padding = "20px 35px";

    popup.style.background =
        "rgba(255,255,255,.12)";

    popup.style.backdropFilter = "blur(15px)";

    popup.style.borderRadius = "18px";

    popup.style.color = "white";

    popup.style.fontSize = "30px";

    popup.style.fontWeight = "700";

    popup.style.zIndex = "9999";

    popup.style.boxShadow =
        "0 15px 40px rgba(0,0,0,.4)";

    document.body.appendChild(popup);

    setTimeout(() => {

        popup.style.transition = ".7s";

        popup.style.opacity = "0";

        popup.style.transform =
            "translate(-50%,-80%)";

    }, 2500);

    setTimeout(() => {

        popup.remove();

    }, 3300);

}


/* ===========================
   SHOW POPUP
=========================== */

blowButton.addEventListener("click", () => {

    setTimeout(() => {

        birthdayPopup();

    }, 500);

});
/* ===================================================
   HAPPY BIRTHDAY BINNI
   SCRIPT.JS (PART 3)
=================================================== */

/* -------------------------
   SPARKLE EFFECT
-------------------------- */

function createSparkle() {

    const sparkle = document.createElement("div");

    sparkle.innerHTML = "✨";

    sparkle.style.position = "fixed";
    sparkle.style.left = Math.random() * window.innerWidth + "px";
    sparkle.style.top = window.innerHeight + "px";

    sparkle.style.fontSize = (18 + Math.random() * 20) + "px";
    sparkle.style.pointerEvents = "none";
    sparkle.style.zIndex = "999";
    sparkle.style.transition = "all 4s linear";

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.style.transform =
            `translateY(-${window.innerHeight + 200}px)
             rotate(${720 + Math.random()*360}deg)`;

        sparkle.style.opacity = "0";

    }, 50);

    setTimeout(() => {

        sparkle.remove();

    }, 4200);

}

setInterval(() => {

    if(document
        .getElementById("celebration")
        .classList.contains("active")){

        createSparkle();

    }

},500);


/* -------------------------
   SMOOTH PAGE TRANSITIONS
-------------------------- */

pages.forEach(page=>{

    page.style.transition =
        "opacity .8s ease, transform .8s ease";

});


/* -------------------------
   PRELOAD IMAGES
-------------------------- */

images.forEach(src=>{

    const img=new Image();

    img.src=src;

});


/* -------------------------
   MUSIC CONTROL
-------------------------- */

const music=document.getElementById("music");

document.addEventListener("visibilitychange",()=>{

    if(!music) return;

    if(document.hidden){

        music.pause();

    }else{

        music.play().catch(()=>{});

    }

});


/* -------------------------
   DOUBLE CLICK CAKE
-------------------------- */

const cake=document.querySelector(".cake");

cake.addEventListener("dblclick",()=>{

    createConfetti(500);

});


/* -------------------------
   KEYBOARD SHORTCUT
-------------------------- */

document.addEventListener("keydown",(e)=>{

    if(e.key==="Enter"){

        const active=document.querySelector(".page.active");

        const btn=active.querySelector(".nextBtn");

        if(btn){

            btn.click();

        }

    }

});


/* -------------------------
   INITIALIZE
-------------------------- */

showPage("welcome");

console.log(
"%c🎉 Happy Birthday Binni! 🎂",
"font-size:22px;color:#ff66aa;font-weight:bold;"
);

console.log(
"%cMade with ❤️ by Tajvir",
"font-size:18px;color:#4facfe;"
);

/* ===================================================
   END OF SCRIPT
=================================================== */