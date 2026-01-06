
const { transformardata } = require("./transformardata.js");

const { fallodata } = require("./fallodata.js");



const container = document.querySelector("#boxcontainer")



//arrayhtmlcards.forEach((elemento)=>{
//  boxcontainer.appendChild(elemento)
//})



const axios = require("axios");


//$.get("https://students-api.up.railway.app/movies")
//.done(transformardata)
//.fail(fallodata)
//axios.get("https://students-api.up.railway.app/movies")
 // .then((response) => {
  //  transformardata(response.data)

//  }).catch((err) => {
 //   fallodata()

  //});

async function getdata() {

  try {
    const response = await axios.get("http://localhost:3002/movies")
    transformardata(response.data.data)

  } catch (error) {
    fallodata()
  }
}
getdata()

