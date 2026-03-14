// Smooth scroll animation for navigation links

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault()

const target = document.querySelector(this.getAttribute("href"))

target.scrollIntoView({
behavior: "smooth",
block: "start"
})

})

})



// Scroll reveal animation

const observer = new IntersectionObserver(entries => {
entries.forEach(entry => {

if(entry.isIntersecting){
entry.target.style.opacity = "1"
entry.target.style.transform = "translateY(0)"
}

})
})

document.querySelectorAll("section, .card").forEach(el => {

el.style.opacity = "0"
el.style.transform = "translateY(40px)"
el.style.transition = "all 0.8s ease"

observer.observe(el)

})



// Floating leaves generator

function createLeaf(){

const leaf = document.createElement("div")

leaf.classList.add("leaf")

leaf.style.left = Math.random() * 100 + "vw"

leaf.style.animationDuration = (Math.random()*5+5) + "s"

document.body.appendChild(leaf)

setTimeout(()=>{
leaf.remove()
},10000)

}

setInterval(createLeaf,1200)



// Form submit animation

const form = document.getElementById("joinForm")

if(form){

form.addEventListener("submit",function(e){

e.preventDefault()

document.body.innerHTML = `

<div style="
height:100vh;
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
text-align:center;
color:white;
font-family:Poppins;
">

<h1>🌿 Thank You For Joining</h1>

<p>You are now part of The Soubhagya Green Initiative.</p>

<button onclick="location.reload()" style="
margin-top:30px;
padding:15px 30px;
border:none;
border-radius:30px;
background:#d1e7dd;
color:#0f5132;
font-weight:bold;
cursor:pointer;
">
Go Back To Website
</button>

</div>

`

})

}

// CURSOR LEAF TRAIL

document.addEventListener("mousemove", function(e){

const leaf = document.createElement("div")

leaf.classList.add("leaf-trail")

leaf.style.left = e.clientX + "px"
leaf.style.top = e.clientY + "px"

document.body.appendChild(leaf)

setTimeout(()=>{
leaf.remove()
},1500)

})