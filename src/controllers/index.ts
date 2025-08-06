import type { Request, Response } from 'express';

class IndexController {
    public getIndex(req: Request, res: Response): void {
        res.send('Hello, World!');
    }
}

export default IndexController;