import express from 'express'
import cors from 'cors'
import client from './src/common/db.js'
import peliculaRoutes from './src/pelicula/routes.js'
import ActorRoutes from './src/actor/routes.js'

const PORT = 3000
const app = express()


app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())


app.get('/', (req, res) => {
    return res.status(200).send('Bienvenido al cine Iplacex')
})

app.use('/api', peliculaRoutes)
app.use('/api', ActorRoutes)

// el servidor solo se levanta si la conexión a Atlas fue exitosa
await client.connect()
    .then(() => {
        console.log('Conexión exitosa al clúster eva-u3-express')

        app.listen(PORT, () => {
            console.log(`Servidor Express corriendo en http://localhost:${PORT}`)
        }).on('error', (e) => {
            console.log('Error al levantar el servidor Express:', e.message)
        })
    })
    .catch((e) => {
        console.log('Error al conectar con el clúster de Atlas:', e.message)
    })