import { Router } from 'express';
import bookRoutes from './book.routes';
import authRoutes from './auth.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/books', bookRoutes);

export default router;
