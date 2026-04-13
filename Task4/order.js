let form=document.getElementById("orderForm")

form.addEventListener("submit",function(e){

e.preventDefault()

let name=document.getElementById("name").value
let address=document.getElementById("address").value
let food=document.getElementById("food").value

if(name=="" || address=="" || food==""){

alert("Please fill all fields")
return

}

let msg=document.getElementById("msg")

msg.innerText="Order placed successfully!"
msg.style.opacity="1"

setTimeout(()=>{
msg.style.opacity="0"
},3000)

startTimer()

})

function startTimer(){

let time=10

let timer=document.getElementById("timer")

let interval=setInterval(()=>{

timer.innerText="Delivery arriving in "+time+" seconds"

time--

if(time<0){

clearInterval(interval)

timer.innerText="Your food has arrived! 🍕"

}

},1000)

}