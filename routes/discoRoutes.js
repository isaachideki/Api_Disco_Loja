import express from "express";
import discoController from "../controllers/discoController.js";
const discoRoutes = express.Router();
import { model } from 'mongoose';

// importando o middleware de autenticação
import Auth from '../middleware/Auth.js';


discoRoutes.get("/discos", discoController.getAllDiscos);
//Endpoint para cadastrar 
discoRoutes.post("/discos", discoController.createDisco);
//Endpoint para deletar um 
discoRoutes.delete("/discos/:id", discoController.deleteDisco);
//Endpoint para editar 
discoRoutes.put("/discos/:id", discoController.updateDisco);

discoRoutes.get("/discos/:id", discoController.getOneDisco);

export default discoRoutes;
