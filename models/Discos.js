import mongoose from "mongoose";
//O campo 'artista' será um documento aninhado
const artistaSchema= new mongoose.Schema({
    name: String,
    country: String,
    types: String
})

const faixaSchema = new mongoose.Schema({
  title: String,
  duration: Number,
})

const precoSchema = new mongoose.Schema({
    valor: Number,
    desconto: Number
})

const discoSchema = new mongoose.Schema({
    name: String,
    year: Number,
    price: Number,
    artista: artistaSchema, //Aninhado com sucesso!
    faixa: faixaSchema,
    preco: precoSchema
    //artistas: [artistaSchema] Se precisasse ser um Array
})

const Disco = mongoose.model('Disco', discoSchema)

export default Disco;