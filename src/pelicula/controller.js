import { ObjectId } from 'mongodb'
import client from '../common/db.js'
import { Pelicula } from './pelicula.js'

const peliculaCollection = client.db('cine-db').collection('peliculas')

async function handleInsertPeliculaRequest(req, res) {
    let data = req.body
    let pelicula = { ...Pelicula }

    pelicula._id = new ObjectId()
    pelicula.nombre = data.nombre
    pelicula.generos = data.generos
    pelicula.anioEstreno = parseInt(data.anioEstreno)

    await peliculaCollection.insertOne(pelicula)
        .then((data) => {
            if (data === null) {
                return res.status(400).json({ mensaje: 'No se pudo agregar la película' })
            }
            return res.status(201).json(pelicula)
        })
        .catch((e) => {
            return res.status(500).json({ error: e.message })
        })
}

async function handleGetPeliculasRequest(req, res) {
    await peliculaCollection.find().toArray()
        .then((data) => {
            return res.status(200).json(data)
        })
        .catch((e) => {
            return res.status(500).json({ error: e.message })
        })
}

async function handleGetPeliculaByIdRequest(req, res) {
    let id = req.params.id

    try {
        let oid = ObjectId.createFromHexString(id)

        await peliculaCollection.findOne({ _id: oid })
            .then((data) => {
                if (data === null) {
                    return res.status(404).json({ mensaje: 'Película no encontrada' })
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

async function handleUpdatePeliculaByIdRequest(req, res) {
    let id = req.params.id
    let data = req.body

    try {
        let oid = ObjectId.createFromHexString(id)

        delete data._id
        if (data.anioEstreno !== undefined) {
            data.anioEstreno = parseInt(data.anioEstreno)
        }

        await peliculaCollection.findOneAndUpdate(
            { _id: oid },
            { $set: data },
            { returnDocument: 'after' }
        )
            .then((data) => {
                if (data === null) {
                    return res.status(404).json({ mensaje: 'Película no encontrada' })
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

async function handleDeletePeliculaByIdRequest(req, res) {
    let id = req.params.id

    try {
        let oid = ObjectId.createFromHexString(id)

        await peliculaCollection.findOneAndDelete({ _id: oid })
            .then((data) => {
                if (data === null) {
                    return res.status(404).json({ mensaje: 'Película no encontrada' })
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
    handleInsertPeliculaRequest,
    handleGetPeliculasRequest,
    handleGetPeliculaByIdRequest,
    handleUpdatePeliculaByIdRequest,
    handleDeletePeliculaByIdRequest
}