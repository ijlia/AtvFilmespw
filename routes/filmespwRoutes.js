import express from 'express';
import filmespwController from '../controllers/filmespw.Controller.js';

const router = express.Router();

router.post('/', filmespwController.postarFilmes);
router.get('/', filmespwController.listarFilmes);
router.get('/:id', filmespwController.listarFilmesPorId);
router.put('/:id', filmespwController.atualizarFilmes);
router.delete('/:id', filmespwController.deletarFilmes);

export default router;