const yesBtn = document.querySelector(".yes");
const noBtn = document.querySelector(".no");
const hoverMsg = document.getElementById("hoverMsg");
const envelope = document.getElementById("envelope-section");
const letter = document.getElementById("letter-section");

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";
});


let scale = 1;

noBtn.addEventListener("click", () => {
    scale += 0.5;
    yesBtn.style.transform = `scale(${scale})`;
});

yesBtn.addEventListener("click", valentineAccepted);

const positions = [
    {top: "75%", left: "20%" },
    {top: "75%", left: "80%" }
]

function valentineAccepted() {
    positions.forEach(pos => {
        const newGif = document.createElement("img");
        newGif.src = "assets/fireworks.gif"; 
        newGif.alt = "Celebration GIF";
        
        
        newGif.style.width = "250px";
        newGif.style.height = "250px";
        newGif.style.position = "absolute";
        newGif.style.top = pos.top;
        newGif.style.left = pos.left;
        newGif.style.transform = "translate(-50%, -50%)";

        document.body.appendChild(newGif);
    })
}