import Usuario from "../../models/Usuario.js";

// GET /api/usuarios
const listar = async (req, res) => {
    try {
        const usuarios = await Usuario.findAll({ order: [["nome", "ASC"]] });
        res.json(usuarios);
    } catch (error) {
        console.error("Erro ao listar usuários:", error);
        res.status(500).json({ erro: "Erro ao listar usuários." });
    }
}

// GET /api/usuarios/:id
const buscar = async (req, res) => {
    try {
        const usuario = await Usuario.findByPk(req.params.id);

        if (!usuario) {
            return res.status(404).json({ erro: "Usuário não encontrado." });
        }

        res.json(usuario);
    } catch (error) {
        console.error("Erro ao recuperar usuário:", error);
        res.status(500).json({ erro: "Erro ao recuperar usuário." });
    }
}

// POST /api/usuarios
const salvar = async (req, res) => {
    try {
        const { nome, email, senha } = req.body;
        const usuario = await Usuario.create({ nome, email, senha });
        res.status(201).json(usuario);
    } catch (error) {
        console.error("Erro ao salvar usuário:", error);
        res.status(500).json({ erro: "Erro ao salvar usuário." });
    }
}

// PUT /api/usuarios/:id
const atualizar = async (req, res) => {
    try {
        const { nome, email, senha } = req.body;
        const usuario = await Usuario.findByPk(req.params.id);

        if (!usuario) {
            return res.status(404).json({ erro: "Usuário não encontrado." });
        }

        await usuario.update({ nome, email, senha });
        res.json(usuario);
    } catch (error) {
        console.error("Erro ao atualizar usuário:", error);
        res.status(500).json({ erro: "Erro ao atualizar usuário." });
    }
}

// DELETE /api/usuarios/:id
const excluir = async (req, res) => {
    try {
        const usuario= await Usuario.findByPk(req.params.id);

        if (!usuario) {
            return res.status(404).json({ erro: "Usuário não encontrado." });
        }

        await usuario.destroy();
        res.status(204).send({ message: "Usuário excluído com sucesso." });
    } catch (error) {
        console.error("Erro ao excluir usuário:", error);
        res.status(500).json({ erro: "Erro ao excluir usuário." });
    }
}

export default {
    listar,
    buscar,
    salvar,
    atualizar,
    excluir
}
