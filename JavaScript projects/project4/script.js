document.addEventListener("DOMContentLoaded",() => {
    let name = document.getElementById("name")
    let amount = document.getElementById("amount")
    let btn = document.getElementById("addbtn")
    let items = document.getElementById("items")
    let total = document.getElementById("show")
    let bdy = document.getElementById("bd")
    // let para = document.querySelectorAll(".para")
    let p1 = document.getElementsByTagName("p")[0]
    let p2 = document.getElementsByTagName("p")[1]
    //     p.classList.remove("hidden")
        
    // })
    let expenses = JSON.parse(localStorage.getItem("expenses")) || []
console.log(expenses);
    bdy.addEventListener("click",(e)=>{
        if(e.target.tagName!='BUTTON'){
        p1.classList.add("hidden")
           p2.classList.add("hidden")
           name.classList.remove("er")
            amount.classList.remove("er")}
    })
    btn.addEventListener("click",()=>
        {
        if(name.value.trim()=="" && amount.value.trim()==""){
           p1.classList.remove("hidden")
           p2.classList.remove("hidden")
           name.classList.add("er")
           amount.classList.add("er")
           return
        }
        else if(name.value.trim()==""){
            p1.classList.remove("hidden")
            name.classList.add("er")
            return
         } else if(amount.value.trim()=="")
          {
              p2.classList.remove("hidden")
              amount.classList.add("er")
              return
           }
           
           else{
            addToExpenses(name.value,amount.value)
            p1.classList.add("hidden")
            p2.classList.add("hidden")
            name.classList.remove("er")
            amount.classList.remove("er")
            name.value = ""
            amount.value = ""
        }
})
function addToExpenses(name,amount){
    expenses.push({id:Date.now(),name:name,amount:amount})
    console.log(expenses);
    saveTasks()
    renderExpenses()   
}
function renderExpenses(){
    items.innerHTML = ""; 
    let t= 0
    if(expenses.length>0){
            expenses.forEach((i,l) =>{
            let item = document.createElement("div")
            t += parseInt(i.amount)
            console.log(t);
            
            item.innerHTML=`
            ${i.name} - $${i.amount}
            <button id="b" class="btnn">remove</button>`
            item.setAttribute("id","abc")
          item.classList.add("rounded-md","bg-gray-700")
            items.append(item)
            total.textContent=`${t}`
            })
    }
    
    else{
        total.textContent="0.00"
        return
    }
}

    document.addEventListener("click",(a)=>{
        if(a.target.classList.contains("btnn")){
        expenses = expenses.filter(e => e.id != a.id)
       
        let ind = expenses.findIndex((item) => item.id === a.id)
        let b = a.target.parentElement
        b.remove()
        expenses.splice(ind,1)
        console.log(expenses);
        renderExpenses()
        saveTasks()
        }
    })
    function saveTasks(){
        localStorage.setItem("expenses",JSON.stringify(expenses))
    }
renderExpenses()
})