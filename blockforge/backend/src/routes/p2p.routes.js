import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'p2p module placeholder' });
});

export default router;
