import express from 'express';
import * as gameController from '../controllers/gameController.js';
import * as ticketController from '../controllers/ticketController.js';

const router = express.Router();

router.post('/game/finish', gameController.finishGame);
router.get('/ticket/claim/:token', ticketController.claimTickets);
router.post('/ticket/mark-viewed/:token', ticketController.markViewed);
router.get('/health', (req, res) => res.json({ status: 'ok', time: new Date() }));

export default router;
