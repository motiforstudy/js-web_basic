const userColor = document.getElementById("userColor")
const apply = document.getElementById("applyBtn")
const display = document.getElementById("displayBox")


apply.addEventListener("click", ()=>{
    display.style.backgroundColor = userColor.value
})