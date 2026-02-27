import { Router } from "express";
import { UsuarioRoutes } from "./Routes/UsuarioRoutes";

const router = Router();
const service = new UsuarioRoutes();

router.post("/usuarios", (req, res) => {
  const usuario = service.cadastrar(req.body);
  res.status(201).json(usuario);
});

router.get("/usuarios", (req, res) => {
  res.json(service.listarTodos());
});

router.get("/usuarios/:id", (req, res) => {
  const usuario = service.buscarPorId(Number(req.params.id));

  if (!usuario) {
    return res.status(404).json({ erro: "Usuário não encontrado" });
  }

  res.json(usuario);
});

export default router;