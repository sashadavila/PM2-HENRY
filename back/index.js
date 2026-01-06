//index.js

const app = require('./src/server');
const {dbcon}=require('./src/config/dbcon');
const { route } = require('./src/routes/movies');

app.use(route)

const PORT = 3002;
dbcon().then(
    res=>{app.listen(PORT, () => {
        console.log(`Servidor escuchando en http://localhost:${PORT}`);
        });
        

    }
)
