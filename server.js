const express = require('express');

const app = express();

app.use(express.json());

const PORT = 3000;

let alunos = [
    {
        id: 1,
        nome:"Ana",
        email:"ana@email.com",
        turma:"TDS2026"
    },
    {
        id: 2,
        nome:"saymon",
        email:"saymonpadilhaalves10@gmail.com",
        turma:"TDS2026"
    }
];

//GET - Listar todos os valores

app.get( "/alunos", (teq, res) => {
    res.status(200).json(alunos);
});

// GET - Consultar aluno pelo id

app.get("/alunos/:id", (req, res) =>{
    const id = Number (req.params.id);

    const aluno = alunos.find(a => a.id === id);

    if (!aluno){
        return res.status(404).json({
            mensagem: "Aluno não encontrado."
        });
    }
    res.status(200).json(aluno);
});

//POST - Cadastrar aluno

app.post("/aluno", (req, res) => {
    const {nome, email, turma} = req.body;

    if(!nome || !email || !turma) {
        return res.status(400).json({
            mensagem:" Informe nome, email e turma"
        });
    }

    const novoAluno ={
        //Operador ternario
        id: alunos.length ? Math.max(...alunos.map(a => a.id)) + 1 :1,
        nome,
        email,
        turma
    };

    alunos.push(novoAluno);
    res.status(200).json(novoAluno);

})

//PUT - Atualizar
app.put('/aluno/:id', (req, res) =>{
    const id = Number(req.params.id);

    const indice = alunos.findIndex(a => a.id === id);

    if(indice === -1) {
        return res.status(404). json({
            mensagem:"Aluno não encontrado"
        });
    }

    const { nome, email, turma} = req.body;

    if(!nome || !email || !turma) {
        return res.status(400).json({
            mensagem:" Informe nome, email e turma"
        });
    }

    alunos[indice] = {
        id,
        nome,
        email,
        turma
    };

    res.status(200).json(alunos[indice]);
});



// PATCH - Atualizar parcialmente um aluno
app.patch("/aluno/:id", (req, res) => {

    const id = Number(req.params.id);

    // Localizar aluno pelo ID
    const indice = alunos.findIndex(a => a.id === id);

    // Verificar se o aluno existe
    if (indice === -1) {
        return res.status(404).json({
            mensagem: "Aluno não encontrado"
        });
    }

    // Receber os dados enviados no body
    const { nome, email, turma } = req.body;

    // Atualizar somente os campos enviados
    if (nome !== undefined) {
        alunos[indice].nome = nome;
    }

    if (email !== undefined) {
        alunos[indice].email = email;
    }

    if (turma !== undefined) {
        alunos[indice].turma = turma;
    }

    // Retornar aluno atualizado
    res.status(200).json({
        mensagem: "Aluno atualizado com sucesso!",
        aluno: alunos[indice]
    });

});


//DELETE - Excluir aluno - desafio montar estrutura

app.delete("/aluno/:id", (req, res) => {
    const id = Number(req.params.id);

    const existe = alunos.some(a =>a.id === id);

    if(!existe){
        res.status(404).json({
            mensagem: "Aluno não encontrado"
        })
    }

    alunos = alunos.filter(a => a.id !== id);
    res.status(204). send();
});

// Iniciar Servidor
app.listen(PORT,() => {
    console.log(`API executando em http://localhost:${PORT}`);



});