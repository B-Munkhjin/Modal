const openBtn=document.querySelector(".opener")
const closeBtn=document.querySelector(".xBtn")
const landing=document.querySelector(".landing")
const modal=document.querySelector(".modal")



///////// open darah uyd open-class(display:block) modal-tai class ruu nemne
/////////close darah uyd open-class remove hiigdne

openBtn.addEventListener("click",()=>{
    modal.classList.add("open")
    landing.classList.add("close")
})

closeBtn.addEventListener("click",()=>{
    modal.classList.remove("open")
    landing.classList.remove("close")
})
