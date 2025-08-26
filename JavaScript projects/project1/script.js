document.addEventListener("DOMContentLoaded",() =>
{
    const inp = document.getElementsByTagName("input")[0];
    let btn = document.getElementById("addbtn");
    let list = document.getElementsByTagName("ul")[0]  //inputs

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [] //array to store tasks

    tasks.forEach(el => renderTask(el))      //task is the previous value given everytime it runs it gives them the previous values from the local storage and we can access them now
        //for each goes on to first element of the array stores it in el and passes el to renderTask
        btn.addEventListener("click",function(){
        let task = inp.value.trim();      //value of the input tag stored
        if(task === "")
            return                                                                                                                                                                      

        const properties ={                  //creating obj of the task with id
            id: Date.now(),
            text: task,
            iscompleted:false
        }

        tasks.push(properties)
        saveTasks()                         //calling the function which will save the tasks to local storage
        renderTask(properties)                 
        inp.value = ""                      //clear input
        
    })
    function renderTask(t){    //whenever the browser loads again  this function will re-render the items from local storage or will take the old data from the storage
        const li = document.createElement("li")
        li.setAttribute("data-id",t.id)
        if(t.iscompleted)
            li.classList.add("completed")
        li.innerHTML = 
        `<div> ${t.text} </div>
        <button>delete</button>`
        li.addEventListener('click',(e) =>{             //click gets stored in an e object and is afterwards used to check where the click occurred
            if(e.target.tagName ==='BUTTON') return     //if click was on the button
            t.iscompleted=!t.iscompleted      
            li.classList.toggle("completed")
            saveTasks()
        })
        li.querySelector("button").addEventListener('click',(e) => {
            e.stopPropagation()
            tasks = tasks.filter(ta => ta.id != t.id)
            li.remove()
            saveTasks()
        })
        list.append(li)
    }   
    function saveTasks(){
        localStorage.setItem('tasks', JSON.stringify(tasks))         //the whole array is stored locally everytime amd not a single task
    }
    })