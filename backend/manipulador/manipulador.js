// Imports
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

// Configurações
const _filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(_filename);
const caminhoDados = path.join(_dirname, "..", "bd", "tabelaLeads.json");
const caminhoDadosManutencao = path.join(_dirname, "..", "bd", "tabelaManuten.json");

// Lógicas
export async function listarTodos () {
    const conteudo = await fs.readFile(caminhoDados, 'utf-8');
    return JSON.parse(conteudo);
}

export async function salvarTodos (cadastros) {
    await fs.writeFile(caminhoDados, JSON.stringify(cadastros, null, 2), 'utf-8');
}

// Manipular o Leads
export async function manipulador_Leads(dados) {
    const leads = await listarTodos();
    const lead = {
        id: randomUUID(),
        nome: dados.nome,
        email: dados.email,
    };

    leads.push(lead);
    await salvarTodos(leads);
    return lead;
}

export async function manipulador_Manutencao(dados) {
    const conteudo = await fs.readFile(caminhoDadosManutencao, 'utf-8');

    const manutencoes = JSON.parse(conteudo);

    const manutencao = {
        id: randomUUID(),
        nome: dados.nome,
        email: dados.email,
        telefone: dados.telefone,
        modelo: dados.modelo,
        tipo_manutencao: dados.tipo_manutencao,
        data: dados.data_entrada,
        descricao: dados.descricao
    };

    manutencoes.push(manutencao);
    await fs.writeFile(caminhoDadosManutencao, JSON.stringify(manutencoes, null, 2), 'utf-8');
    return manutencao;
}
// Funções Auxiliares