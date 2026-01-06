const URL = 'http://localhost:3002/movies';



const title = document.getElementById('title');
const year =document.getElementById('year');
const director =document.getElementById('director');
const duration =document.getElementById('duration');
const genre =document.getElementById('genre');
const rate =document.getElementById('rate');
const poster =document.getElementById('poster');



const buttonsend = document.getElementById('send');

buttonsend.addEventListener('click',async(e)=>{
    e.preventDefault();
    //creamos el objeto quevamos a enviar 
    const data = {
        title: title.value,
        year: year.value,
        director: director.value,
        duration: duration.value,
        genre: genre.value,
        rate: rate.value,
        poster: poster.value,
    };



    try {
        const response = await axios.post(URL, data, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        console.log('Película creada con éxito:', response.data);
    
    } catch (error) {
        console.error('Error al crear la película:', error);
    }
});

function clearForm() {
    title.value = '';
    year.value = '';
    director.value = '';
    duration.value = '';
    genre.value = '';
    rate.value = '';
    poster.value = '';
}

    
    



