import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'chain module placeholder' });
});

export default router;
