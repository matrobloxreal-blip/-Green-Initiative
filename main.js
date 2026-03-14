// ===============================
// NAVBAR SCROLL EFFECT
// ===============================

window.addEventListener("scroll", function () {

const navbar = document.querySelector("nav")

if (window.scrollY > 50) {
navbar.style.background = "rgba(0,0,0,0.4)"
navbar.style.backdropFilter = "blur(15px)"
} else {
navbar.style.background = "rgba(255,255,255,0.05)"
}

})



// ===============================
// FORM VALIDATION
// ===============================

const form = document.getElementById("joinForm")

form.addEventListener("submit", function(e){

e.preventDefault()

document.getElementById("tree-container").style.display = "flex"

setTimeout(()=>{

document.getElementById("tree-container").innerHTML += `

<h1>🌳 Thank You For Joining!</h1>

<p>You helped grow our forest.</p>

<button onclick="location.reload()">Go Back</button>

`

},3500)

})

// ===============================
// THANK YOU PAGE
// ===============================

function showThankYou(){

document.body.innerHTML = `

<div style="
height:100vh;
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
text-align:center;
font-family:Poppins;
background:linear-gradient(120deg,#0f5132,#198754,#4caf50);
color:white;
">

<h1 style="font-size:50px;">🌿 Thank You!</h1>

<p style="margin-top:15px;font-size:18px;">
Thank you for joining <b>The Soubhagya Green Initiative</b>.
Together we will make the Earth greener.
</p>

<button onclick="goBack()" style="
margin-top:30px;
padding:15px 35px;
border:none;
border-radius:30px;
background:white;
color:#198754;
font-weight:600;
cursor:pointer;
font-size:16px;
">
Go Back
</button>

</div>

`

}

function goBack(){
location.reload()
}



// ===============================
// SIMPLE SCROLL FADE ANIMATION
// ===============================

const elements = document.querySelectorAll(".card, .glass")

window.addEventListener("scroll", () => {

elements.forEach(el => {

const position = el.getBoundingClientRect().top
const screenHeight = window.innerHeight

if(position < screenHeight - 100){

el.style.opacity = "1"
el.style.transform = "translateY(0)"

}

})

})



// ===============================
// INITIAL STYLE
// ===============================

elements.forEach(el => {

el.style.opacity = "0"
el.style.transform = "translateY(40px)"
el.style.transition = "all 0.8s ease"

})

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