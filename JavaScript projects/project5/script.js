document.addEventListener("DOMContentLoaded",() =>{
    const strt = document.getElementById("strt")
    const strtbtn = document.getElementById("startbtn")
    const qcntnr = document.getElementById("question-cntnr")
    const question = document.getElementById("question")
    const questionlist = document.getElementById("questionchoice")
    const nextbtn = document.getElementById("nextbtn")
    const scont = document.getElementById("score")
    const total = document.getElementById("total")
    const restartbtn = document.getElementById('restart-btn')
    // console.log(strtbtn);
    scont.classList.add("hidden")
    qcntnr.classList.add("hidden")
    const ques = [
        {question : "What is the capital of Australia?",
            options : ["Sydney", "Canberra" ,  "Melbourne" , "Brisbane"],
            answer:"Canberra"
        },
        {question : "Which planet is known as the Red Planet?",
            options : ["Venus", "Earth" ,  "Mars" , "Jupiter"],
            answer:"Mars"
        },
        {question : "What is the hardest natural substance on Earth?",
            options : ["Gold", "Iron" ,  "Quartz" , "Diamond"],
            answer:"Diamond"
        }
    ]

    let currentQuestionindex = 0
    let score = 0

    strtbtn.addEventListener("click",startquiz)
        function startquiz(){
        strt.classList.add("hidden")
        scont.classList.add("hidden")
        qcntnr.classList.remove("hidden")
        showquestion()
        }

    function showquestion(){

        if(currentQuestionindex < ques.length){
            qcntnr.classList.remove("hidden")
            scont.classList.add("hidden")
       nextbtn.classList.add("hidden")
       question.textContent = ques[currentQuestionindex].question
       questionlist.innerHTML = ""
       ques[currentQuestionindex].options.forEach(choice =>{
        let el = document.createElement("li")
        el.textContent = `${choice}`
        el.addEventListener("click",()=>next(choice))
        el.classList.add("bg-gray-700")
        questionlist.append(el)
     })
    }
    else{
        result()
    }
}
      function next(choice){
        if(choice == ques[currentQuestionindex].answer)
            score++
        nextbtn.classList.remove("hidden")
    }
    nextbtn.addEventListener("click",()=>{
        currentQuestionindex++
        console.log(currentQuestionindex);
        
        showquestion()
    })
       function result(){
            qcntnr.classList.add("hidden")
            strt.classList.add("hidden")
            nextbtn.classList.add("hidden")
            total.textContent = `${score}`
            scont.classList.remove("hidden")
       }
       restartbtn.addEventListener("click",()=>{
        currentQuestionindex=0 
        score=0
        showquestion()
       })
})