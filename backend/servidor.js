// Imports
import express from "express"
import { fileURLToPath } from "node:url";
import { manipulador_Leads, manipulador_Manutencao } from "./manipulador/manipulador.js";

// Configurações do Servidor
export const app = express();
app.use(express.json());

// Fazendo o Backend ver o Frontend
const pasta_front = fileURLToPath(new URL("../frontend/", import.meta.url));

app.use(express.static(pasta_front));

app.use(express.urlencoded({extended: true}));

// Rotas
// Página Inicial
app.get("/", (req, res) => {
    res.redirect("/pages/landing-page.html");
});

// Post do Leads
app.post("/inscrever", async (req, res) => {
    try {
        const lead = await manipulador_Leads(req.body);

        res.status(200).json({mensagem: "Cadastro realizado com sucesso! 😃"});
    }
    catch(error) {
       res.status(400).json({erro: error.message});
       console.log("Erro", error);
    }
});

// Post do Formulário de manutenção
app.post("/manutencao", async (req, res) => {
    try {
        const manutencao = await manipulador_Manutencao(req.body);
        res.status(201).json({mensagem: "Entrada de manutenção realizada com sucesso! 😃🏍️"});
    }
    catch(error) {
        res.status(400).json({erro: error.message});
        console.log("Erro", error);
    }
});

// Funções Auxiliares
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000 🪶");
});
