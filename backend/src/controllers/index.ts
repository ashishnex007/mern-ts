import { Request, Response } from 'express';

export const getExampleData = (req: Request, res: Response) => {
    res.json({ message: 'This is example data' });
};

export const postExampleData = (req: Request, res: Response) => {
    const data = req.body;
    // Process the data as needed
    res.status(201).json({ message: 'Data received', data });
};

// Add more controller functions as needed for your application.