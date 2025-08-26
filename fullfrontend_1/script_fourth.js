document.getElementsByTagName("button")[0].addEventListener("click",function(){
    let a = document.createElement("li")
    a.textContent = "Eggs"

    document.getElementsByTagName("ul")[0].appendChild(a)
})