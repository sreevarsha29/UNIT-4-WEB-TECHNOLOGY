let form=document.getElementById("contactForm")

form.addEventListener("submit",function(e){

e.preventDefault()

let name=document.getElementById("name").value
let email=document.getElementById("email").value
let message=document.getElementById("message").value

if(name=="" || email=="" || message==""){
alert("Please fill all fields")
return
}

let msg=document.getElementById("msg")

msg.innerText="Message sent successfully!"
msg.style.opacity="1"

setTimeout(()=>{
msg.style.opacity="0"
},3000)

form.reset()

})