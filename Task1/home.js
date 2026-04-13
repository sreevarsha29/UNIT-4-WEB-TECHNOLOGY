let images=[
"https://images.unsplash.com/photo-1504674900247-0877df9cc836",
"https://images.unsplash.com/photo-1550547660-d9450f859349",
"https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
"https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
]

let index=0

let slide=document.getElementById("slide")

slide.src=images[0]

setInterval(()=>{

index++

if(index>=images.length){
index=0
}

slide.src=images[index]

},3000)

function showOffer(){

let offer=document.getElementById("offer")

offer.innerText="🔥 Today: Buy 1 Pizza Get 1 Free!"
offer.style.opacity="1"

setTimeout(()=>{
offer.style.opacity="0"
},3000)

}