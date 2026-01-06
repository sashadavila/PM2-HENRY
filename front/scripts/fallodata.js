
const{tempData}=require("./tempData.js");
const{jsahtmln}=require("./jsahtmlcards.js");


function fallodata() {
    alert  ("el servidor no responde,se envia la data de forma local")

const arrayhtmlcards = tempData.map(jsahtmln)

arrayhtmlcards.forEach((elemento)=>{
    boxcontainer.appendChild(elemento)
})
}
module.exports ={
    fallodata
}

