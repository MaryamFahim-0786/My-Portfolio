const toggle =
document.querySelector(".chat-toggle");


const windowChat =
document.querySelector(".chat-window");


const closeChat =
document.querySelector(".chat-close");


toggle.onclick=()=>{

    windowChat.classList.add("active");

};


closeChat.onclick=()=>{

    windowChat.classList.remove("active");

};



const input =
document.getElementById("user-input");


const send =
document.getElementById("send-message");


const body =
document.getElementById("chat-body");



send.onclick=()=>{


let message=input.value.trim();


if(message==="") return;


addMessage(message,"user-message");


input.value="";


setTimeout(()=>{

let reply=getReply(message);

addMessage(reply,"bot-message");


},700);


};



function addMessage(text,className){

let div=document.createElement("div");

div.className=className;

div.innerText=text;

body.appendChild(div);

body.scrollTop=body.scrollHeight;

}



function getReply(message){


message=message.toLowerCase();



if(message.includes("skill"))

return "Maryam works with Python, JavaScript, React, Node.js, MongoDB, Machine Learning and AI.";



if(message.includes("project"))

return "Maryam is building AI and Full Stack projects including modern web applications and intelligent systems.";



if(message.includes("contact"))

return "You can contact Maryam through LinkedIn, GitHub or email available in the portfolio.";



if(message.includes("who"))

return "Maryam Fahim is an AI Engineer and Full Stack Developer focused on creating intelligent digital experiences.";



return "I can help you learn about Mary's skills, projects, experience and technologies.";

}