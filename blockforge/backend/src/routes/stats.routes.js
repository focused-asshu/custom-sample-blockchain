import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'stats module placeholder' });
});

export default router;
