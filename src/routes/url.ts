import { Router } from 'express';
import { index, show, create, update, remove } from '../controllers/url';

export const urlRouter = Router();

urlRouter.get('/', index);
urlRouter.get('/:id', show);
urlRouter.post('/', create);
urlRouter.put('/:id', update);
urlRouter.delete('/:id', remove);
