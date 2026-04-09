import discoService from "../services/discoService.js";
import { ObjectId } from 'mongodb'

//Função para tratar a requisição de listar os discos
const getAllDiscos = async (req, res) => {
  try {
    const discos = await discoService.getAll();
    res.status(200).json({ discos: discos });
    //RRRAAAAAEEEE *Klank Klank* muitos nomes iguais
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Erro interno do servidor. Não foi possível listar os discos." });
  }
};

//Função para tratar a requisição de Cadastrar o disco
const createDisco = async (req, res) => {
  try {
    const {title,year,gender,copies_sold,awards,artist,track,} = req.body 
    //Passando os dados para o Service
    await discoService.Create(title,year, gender,copies_sold,awards,artist,track)
    res.status(201).json("O disco foi cadastrado com sucesso!")
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Erro interno do servidor. Não foi possível cadastrar o disco." });
  }
};

//Função para deletar um disco
const deleteDisco= async(req,res)=>{
  try{
    //Coletando a id
    const id=req.params.id;
    //Validação do id 
    if(ObjectId.isValid(id)){
    await discoService.Delete(id)
    res.status(204).json({ message: "Disco excluído com sucesso." });
  }else{
    res.status(400).json({ error: "Id inválido." });
  }
}catch(error){
  console.log(error)
  res.status(500).json({ error: "Erro interno do servidor." });
}
}

const updateDisco = async(req,res)=>{
  try{
    const id= req.params.id;
    if(ObjectId.isValid(id)){
      const {title,year,gender,copies_sold,awards,artist,track} = req.body;
      const disco= await discoService.Update(id,title,year,gender,copies_sold,awards,artist,track);
      res.status(200).json({message: "Disco atualizado com sucesso!",disco:disco})
    } else{
      res.status(400).json({ error: "Ocorreu um erro na validação da Id." });
    }
  }catch(error){
    console.log(error)
    res.status(500).json({ error: "Erro interno do servidor." });
  }
}

const getOneDisco = async(req,res)=>{
  try{
    const id = req.params.id;
    if(ObjectId.isValid(id)){
      const disco= await discoService.getOne(id)
      if(!disco){
        res.status(404).json({message: 'O disco buscado não foi encontrado'})
      }else{
        res.status(200).json({disco})
      }
    }else{
      res.status(400).json({error: 'A id informada é inválida.'})
    }
  }catch(error){
    console.log(error)
    res.status(500).json({error: 'Erro interno do sevidor'})
  }
}

export default { getAllDiscos, createDisco, deleteDisco, updateDisco, getOneDisco};
