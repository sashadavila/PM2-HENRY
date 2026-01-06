function jsahtmln (movie){


    const div1 = document.createElement("div");
    const div2 = document.createElement("div");
    const img = document.createElement("img");
    const h3 = document.createElement("h3");
    const p1 = document.createElement("p");
    const p2= document.createElement("p");
    const p3=document.createElement("p");
    const p4= document.createElement("p")
    const button =document.createElement("button");
    
    
    img.src = movie.poster
    img.classList.add("imgcard")
    img.alt = movie.title 
    
    h3.innerHTML = movie.title
    h3.classList.add("titulopelicula")
    
    button.innerHTML = "ver ahora";
    button.classList.add("verahora")
    
    div2.classList.add("content")
    div1.classList.add("box-1")
    
    p1.innerHTML=movie.year
    p2.innerHTML=movie.director
    p3.innerHTML=movie.duration
    p4.innerHTML=movie.genre
    
    
    div1.appendChild(div2)
    div1.appendChild(img)
    div1.appendChild(h3)
    div1.appendChild(p1)
    div1.appendChild(p2)
    div1.appendChild(p3)
    div1.appendChild(p4)
    div1.appendChild(button)
    
    return div1
    }

    module.exports={
        jsahtmln
    }