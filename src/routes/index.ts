import { Router } from 'express';
import  IndexController  from '../controllers/index';

const router = Router();
const indexController = new IndexController();

export default function setRoutes(app: any) {
    app.use('/', router);
    router.get('/', indexController.getIndex.bind(indexController));
}
