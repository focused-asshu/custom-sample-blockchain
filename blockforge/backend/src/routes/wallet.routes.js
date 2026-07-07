import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'wallet module placeholder' });
});

export default router;
