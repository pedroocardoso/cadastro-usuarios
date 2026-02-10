import express from 'express';
import cors from 'cors';
import "dotenv/config";
import { PrismaClient } from './generated/prisma/client.ts';

const prisma = new PrismaClient()

const app = express();
app.use(express.json());
app.use(cors());

app.post('/usuarios', async (req, res) => {
    
    await prisma.user.create({
        data: {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
        }
    })

    res.status(201).json(req.body)
});

app.get('/usuarios', async (req, res) => {
    
    const users = await prisma.user.findMany()

    res.status(200).json(users)
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});

app.put('/usuarios/:id', async (req, res) => {
    
    await prisma.user.update({
        where:{
            id: req.params.id
        },
        data: {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
        }
    })

    res.status(201).json(req.body)
});

app.delete('/usuarios/:id', async (req, res) => {

    await prisma.user.delete({
        where:{
            id: req.params.id
        }
    })

    res.status(200).send({message: "Usuário deletado com sucesso!"})
});


/*

pedroocardoso98
urlG1O5lQrsIjeLP

*/