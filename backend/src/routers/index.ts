import { Router } from 'express';
import apiRoutes from './user/api';

const router = Router();

export const setupRoutes = (app: any) => {
    app.use('/api', apiRoutes);
};

export default router;