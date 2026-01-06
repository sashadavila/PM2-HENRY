const{jsahtmln}= require("./jsahtmlcards.js");


function transformardata(arraymovies){
    let id =1
    arraymovies.forEach((movie)=>{
        movie.id = id++

    })

    
    const arrayhtmlcards = arraymovies.map(jsahtmln)



    
    arrayhtmlcards.forEach((elemento)=>{
        boxcontainer.appendChild(elemento)
    })
    
}
module.exports = {transformardata}