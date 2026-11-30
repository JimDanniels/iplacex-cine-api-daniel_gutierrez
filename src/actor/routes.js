import express from 'express'
import controller from './controller.js'

const ActorRoutes = express.Router()

ActorRoutes.post('/actor', controller.handleInsertActorRequest)
ActorRoutes.get('/actores', controller.handleGetActoresRequest)
ActorRoutes.get('/actor/:id', controller.handleGetActorByIdRequest)
// "/actor/:pelicula" chocaría con "/actor/:id", por eso se agrega "pelicula/"
ActorRoutes.get('/actor/pelicula/:pelicula', controller.handleGetActoresByPeliculaIdRequest)

export default ActorRoutes