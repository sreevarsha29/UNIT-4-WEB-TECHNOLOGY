function showImage(img){

let popup=document.getElementById("popup")
let popupImg=document.getElementById("popupImg")

popup.style.display="flex"
popupImg.src=img.src

}

function closeImage(){

document.getElementById("popup").style.display="none"

}