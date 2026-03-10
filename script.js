// ===== BUSCADOR =====

const searchBar = document.getElementById("searchBar")
const cards = document.querySelectorAll(".card")

if(searchBar){

searchBar.addEventListener("keyup", function(){

let search = searchBar.value.toLowerCase()

cards.forEach(card => {

let text = card.innerText.toLowerCase()

if(text.includes(search)){
card.style.display = "block"
}else{
card.style.display = "none"
}

})

})

}


// ===== PARTICULAS ESPACIO =====

const canvas = document.getElementById("particles")

if(canvas){

const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

let particles = []

class Particle{

constructor(){

this.x = Math.random()*canvas.width
this.y = Math.random()*canvas.height
this.size = Math.random()*2 + 0.5

this.speedX = (Math.random()-0.5)*0.3
this.speedY = (Math.random()-0.5)*0.3

}

update(){

this.x += this.speedX
this.y += this.speedY

if(this.x > canvas.width) this.x = 0
if(this.x < 0) this.x = canvas.width

if(this.y > canvas.height) this.y = 0
if(this.y < 0) this.y = canvas.height

}

draw(){

ctx.fillStyle = "white"

ctx.beginPath()

ctx.arc(this.x,this.y,this.size,0,Math.PI*2)

ctx.fill()

}

}

function initParticles(){

for(let i=0;i<120;i++){

particles.push(new Particle())

}

}

function animateParticles(){

ctx.clearRect(0,0,canvas.width,canvas.height)

particles.forEach(p=>{

p.update()
p.draw()

})

requestAnimationFrame(animateParticles)

}

initParticles()
animateParticles()

}


// ===== ANIMACION AL HACER SCROLL =====

const observer = new IntersectionObserver(entries =>{

entries.forEach(entry =>{

if(entry.isIntersecting){

entry.target.style.opacity = 1
entry.target.style.transform = "translateY(0)"

}

})

})

cards.forEach(card=>{

card.style.opacity = 0
card.style.transform = "translateY(40px)"
card.style.transition = "0.6s"

observer.observe(card)

})