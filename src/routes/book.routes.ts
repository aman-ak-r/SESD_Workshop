import { Router } from 'express';
import { BookController } from '../controllers/book.controller';
import { protect } from '../middlewares/auth.middleware';

const router = Router();
const bookController = new BookController();

router.get('/', bookController.getAll);
router.get('/:id', bookController.getOne);

router.use(protect as any); // Type assertion to avoid express type conflict
router.post('/', bookController.create);
router.put('/:id', bookController.update);
router.delete('/:id', bookController.delete);

export default router;
