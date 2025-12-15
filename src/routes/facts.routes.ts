import { Router } from "express";
import { addFact, getFacts, getRandomFact } from "../controllers/facts.controller";

const router = Router();

router.get('/api/facts', getFacts);
router.get('/api/facts/random', getRandomFact );
router.post('/api/facts/add', addFact);

export default router;