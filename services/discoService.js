import Disco from "../models/Discos.js";

//todos os métodos devem estar dentro dessa primeira chave da Classe
class discoService {
  //Da pra colocar qualquer nome para a função, bom relembrar porque pensei ser uma palavra reservada
  //Funções assíncronas são não bloqueantes
  async getAll() {
    try {
      //trata o sucesso
      //.Find() é o método do Mongoose para buscar registros no banco
      const discos = await Disco.find();
      return discos;
    } catch (error) {
      //Trata a falha
      console.log(error);
    }
  }
  //Cadastrar game
  async Create(title,year,gender,copies_sold,awards,artist, track){
    try{
      const newDisco= new Disco({
        title,
        year,
        gender,
        copies_sold,
        awards,
        artist,
        track,
      })
      //Gravando no banco
      await newDisco.save(); // .save() é um método do mongoose para cadastrar no BD
    }catch(error){
      console.log(error);
    }
  }
  //Exlcuir Game
  async Delete(id){
    try{
      await Disco.findByIdAndDelete(id) //Método do Mongoose que seleciona o game e o deleta, ambos de uma só vez
      console.log(`O Disco com a id: ${id} foi deletado`)
    }catch(error){
      console.log(error)
    }
  }

  async Update(title,year,gender,copies_sold,awards,artist, track){
    try{
      const updatedDisco= await Disco.findByIdAndUpdate(id,{
         title,
        year,
        gender,
        copies_sold,
        awards,
        artist,
        track,
      },{new:true}//Retorna o objeto anterior
      )
      console.log(`O Disco com a id ${id} foi alterado.`)
      return updatedDisco;
    }catch(error){
      console.log(error)
    }
  }

  async getOne(id){
    try{
      const disco= await Disco.findOne({_id:id})
      return disco
    }catch(error){
      console.log(error)
    }
  }
}



//Para exportar uma classe é necessário o 'new' após do default
export default new discoService();
