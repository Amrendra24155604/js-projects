document.getElementsByTagName("button")[0].addEventListener("click",function(){
    let a = document.getElementsByClassName("fi")[0]
    console.log(a)
    a.firstElementChild.classList.add("highlight")
})