let select=document.querySelector(".select-heading")
let arrow=document.querySelector(".select-heading img")
let options=document.querySelector(".options")
let option=document.querySelectorAll(".option")
let selecttext =document.querySelector(".select-heading span")

select.addEventListener("click" , ()=>{
options.classList.toggle("active-options")
arrow.classList.toggle("rotate")
})

option.forEach((iteam)=>{
    iteam.addEventListener("click",()=>{
        selecttext.innerText=iteam.innerText
    })
})


//chat bot

let prompt=document.querySelector(".prompt")
let chatbtn=document.querySelector(".input-area button")
let chatcontainer=document.querySelector(".chat-container")
let h1=document.querySelector(".h1")
let chatimg=document.querySelector("#chatbotimg")
let chatbox=document.querySelector(".chat-box")

let userMessage=""
chatimg.addEventListener("click",()=>{
chatbox.classList.toggle("active-chat-box")
if(chatbox.classList.contains("active-chat-box")){
    chatimg.src="cross.svg"
}else{
    chatimg.src="chatbot.svg"
}
})







let Api_url="https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=AIzaSyByRqNeHOpjkvFZCTjW6eRPgD5VT0XtRBQ";

async function generateApiResponse(aiChatBox){
    const textElement=aiChatBox.querySelector(".text")
  try{
    const response=await fetch(Api_url,{
        method:"POST",
        headers:{"Content-Type": "application/json"},
        body:JSON.stringify({
            contents:[{
                "role":"user",
                "parts":[{text:`${userMessage}in 10 words`}]
            }]
        })
    })
    const data=await response.json()
    const apiResponse=data?.candidates[0].content.parts[0].text.trim();
    textElement.innerText=apiResponse

  }
  catch(error){
    console.log(error)
  }
  finally{
    aiChatBox.querySelector(".loading").style.display="none"
  }
}

function createChatBox(html,className){
    const div=document.createElement("div")
    div.classList.add(className)
    div.innerHTML=html;
    return div
}

function showLoading(){
    const html=`<p class= "text"></p>
    <img src="load.gif" class="loading" width="50px">`
    let aiChatBox= createChatBox(html,"ai-chat-box")
    chatcontainer.appendChild(aiChatBox)
    generateApiResponse(aiChatBox)

}

chatbtn.addEventListener("click " , ()=>{
    h1.style.display="none"
    userMessage=prompt.value;
    const html= `<p class="text"></p>`
let userChatBox=createChatBox(html,"user-chat-box")
userChatBox.querySelector(".text").innerText=userMessage
    chatcontainer.appendChild(userChatBox)
prompt.value=""
setTimeout(showLoading,500)          
})


//virtual Assistant

let ai=document.querySelector(".virtual-assistant img")
let speakpage=document.querySelector(".speak-page")
let content=document.querySelector(".speak-page h1")



function speak(text){
    let text_speak=new SpeechSynthesisUtterance(text)
    text_speak.rate=1
    text_speak.pitch=1
    text_speak.volume=1
    text_speak.lang="hi-G8"
    window.speechSynthesis.speak(text_speak)
}

let speechRecognition= window.speechRecognition || window.webkitSpeechRecognition
    let recognition = new speechRecognition()

    recognition.onresult=(event)=>{
        speakpage.style.display="none"
        let currentIndex=event.resultIndex
        let transcript= event.results[currentIndex][0].transcript
        content.innerText=transcript
        takeCommand(transcript.toLowerCase())

    }


    function takeCommand(message){
        if(message.includes("open") && message.includes("chat")){
            speak("okay sir")
            chatbox.classList.add("active-chat-box")
        }else if(message.includes("close") && message.includes("chat")){
            speak("okay sir")
            chatbox.classList.remove("active-chat-box")
        }else if(message.includes("back")){
            speak("okay sir")
            window.open("file:///C:/Users/HP/Desktop/gym%20website/back.html")
        }else if(message.includes("leg")){
            speak("okay sir")
            window.open("file:///C:/Users/HP/Desktop/gym%20website/leg.html")
        }else if(message.includes("shoulder")){
            speak("okay sir")
            window.open("file:///C:/Users/HP/Desktop/gym%20website/shoulder.html")
        }else if(message.includes("chest")){
            speak("okay sir")
            window.open("file:///C:/Users/HP/Desktop/gym%20website/chest.html")
        }else if(message.includes("biceps")){
            speak("okay sir")
            window.open("file:///C:/Users/HP/Desktop/gym%20website/biceps-triceps.html")
        }else if(message.includes("workout")){
            speak("okay sir")
            window.open("file:///C:/Users/HP/Desktop/gym%20website/workout.html")
        }else if(message.includes("who create you")){
            speak("I am created by Somya")
    }else if(message.includes("who are you")){
        speak("I am your gym assistent")
}
    }
    
    ai.addEventListener("click",()=>{
        recognition.start()
        speakpage.style.display="flex";
        })
