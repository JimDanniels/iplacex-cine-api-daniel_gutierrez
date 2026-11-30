import { ObjectId } from 'mongodb'
import client from '../common/db.js'
import { Actor } from './actor.js'

const actorCollection = client.db('cine-db').collection('actores')

async function handleInsertActorRequest(req, res) {
    let data = req.body

    // validar que la película exista, buscándola por su nombre
    await client.db('cine-db').collection('peliculas').findOne({ nombre: data.nombrePelicula })
        .then(async (pelicula) => {
            if (pelicula === null) {
                return res.status(404).json({ mensaje: 'La película no existe' })
            }

            let actor = { ...Actor }

            actor._id = new ObjectId()
            actor.idPelicula = pelicula._id.toString()
            actor.nombre = data.nombre
            actor.edad = parseInt(data.edad)
            actor.estaRetirado = data.estaRetirado === true
            actor.premios = data.premios

            await actorCollection.insertOne(actor)
                .then(() => {
                    return res.status(201).json(actor)
                })
                .catch((e) => {
                    return res.status(500).json({ error: e.message })
                })
        })
        .catch((e) => {
            return res.status(500).json({ error: e.message })
        })
}

async function handleGetActoresRequest(req, res) {
    await actorCollection.find().toArray()
        .then((data) => {
            return res.status(200).json(data)
        })
        .catch((e) => {
            return res.status(500).json({ error: e.message })
        })
}

async function handleGetActorByIdRequest(req, res) {
    let id = req.params.id

    try {
        let oid = ObjectId.createFromHexString(id)

        await actorCollection.findOne({ _id: oid })
            .then((data) => {
                if (data === null) {
                    return res.status(404).json({ mensaje: 'Actor no encontrado' })
                }
                return res.status(200).json(data)
            })
            .catch((e) => {
                return res.status(500).json({ error: e.message })
            })
    } catch (e) {
        return res.status(400).json({ mensaje: 'Id mal formado' })
    }
}

async function handleGetActoresByPeliculaIdRequest(req, res) {
    let idPelicula = req.params.pelicula

    try {
        ObjectId.createFromHexString(idPelicula) // valida que el id tenga formato correcto

        await actorCollection.find({ idPelicula: idPelicula }).toArray()
            .then((data) => {
                if (data.length === 0) {
                    return res.status(404).json({ mensaje: 'No hay actores para esa película' })
                }
                return res.status(200).json(data)
            })
            .catch((e) => {
                return res.status(500).json({ error: e.message })
            })
    } catch (e) {
        return res.status(400).json({ mensaje: 'Id mal formado' })
    }
}

export default {
    handleInsertActorRequest,
    handleGetActoresRequest,
    handleGetActorByIdRequest,
    handleGetActoresByPeliculaIdRequest
}