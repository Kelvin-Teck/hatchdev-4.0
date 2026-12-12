import express, { Request, Response } from 'express'
import { authenticate } from '../middlewares/auth';
import Task from '../models/task';


const router = express.Router();


router.post('/create', authenticate, async (req: Request, res: Response) => {

    const userId = req.user?.id;
    const {title, description, dueDate, priority, assigneeId }    =  req.body

    if (!title || !description || !dueDate || !priority || !assigneeId) {
        return res.status(404).json({message: 'please enter all fields'})
    }


    const newTask = {
        title,
        description,
        dueDate,
        priority,
        assigneeId,
        assignerId: userId
    }


    await Task.create(newTask)

    return res.status(201).json({message: 'Task created successfully'})
 })


router.get('/tasks', async (req: Request, res: Response) => {
    const userId = req.user?.id;
   const {priority} = req.query

    if (priority) {
        const priorityTasks = await Task.findAll({ where: {assingerId: userId, priority } });

    return res
      .status(200)
      .json({ message: "All tasks retrieved successfully", data: priorityTasks });

        
    }

    const tasks = await  Task.findAll({});
   
    return res.status(200).json({message: 'All tasks retrieved successfully', data: tasks})
})




export default router; 