const planet = document.getElementById("planet")
const images = document.getElementById("image");
const button = document.getElementById("button");
const mass = document.getElementById("mass");
const displayResult = document.getElementById("weight-result");
const answer = document.getElementById("answer");
const errorMsg = document.getElementById("error-msg");
const imageName = document.getElementById("image-name");
const planetImages ={
    mercury:"mercury.png",
    venus:"venus.png",
    earth:"earth1.png",
    mars:"mars.png",
    jupiter:"jupyter.png",
    saturn:"Saturn.png",
    uranus:"uranus.png",
    neptune:"neptune.png"
}

const planetGravity ={
    mercury:3.7,
    venus:8.87,
    earth:9.81,
    mars:3.71,
    jupiter:24.79,
    saturn:10.44,
    uranus:8.69,
    neptune:11.15
}


button.addEventListener("click",()=>{
    const userMass = Number(mass.value)
    let selectedPlanet = planet.value.toLocaleLowerCase()
    let remaining = selectedPlanet.slice(1,)
    let firstCaps= selectedPlanet.slice(0,1);
    let firstCapPlanet = firstCaps.toUpperCase()+""+remaining

    const imagePath = planetImages[selectedPlanet];

    if(mass.value.trim()==="" || !Number.isFinite(userMass) ||userMass<=0){
        errorMsg.textContent="Please enter a valid mass Greater than zero ";
        errorMsg.style.display="block"
        return;
    }
    images.src = imagePath;
    imageName.textContent=firstCapPlanet;
    images.alt = selectedPlanet;
    const calculatedMass = Number(mass.value * Number(planetGravity[selectedPlanet]));
    answer.textContent = `Your weight on ${firstCapPlanet} is ${calculatedMass.toFixed(2)}N `
    

    
    
    
    
    
})