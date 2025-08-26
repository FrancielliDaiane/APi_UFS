import colecaoAluno from "./dados/dadosaluno.js";
import express from 'express';
import colecaoAluno from "./dadosaluno.js";

const app = express();

app.get('/aluno', (req, res) => { 
    res.json(colecaoAluno)
});

app.get('/aluno/:idaluno', (req, res) =>{
    const idAluno = parseInt(req.params.idaluno);
    let mensagemErro = '';
    let aluno;
    
    if (!(isNaN(idAluno))) {
        aluno = colecaoAluno.find(u => u.id === idAluno)
        if(!aluno){
            mensagemErro = 'Aluno não encontrado';
        }
    }else {
        mensagemErro = 'Requisição inválida'
    }

    if (aluno) {
        res.json(aluno);
    }else {
        res.status(404).json({ "erro" : mensagemErro});
    }
})

app.listen(8080, () => {
    let data = new Date();
    console.log('Servidor iniciando na porta 8080 em: ' + data);
});



