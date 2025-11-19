import express from 'express';
import cors from 'cors';
import { prisma } from './lib/utils'
import { TaskStatus } from '../generated/prisma';

interface Task {
  id: number
  title: string
  description: string
  type: string
  status: TaskStatus
  createdAt: string
  updatedAt: string
}

export const app = express();

const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.get('/tasks', async (req, res) => {

  const tasks = await prisma.task.findMany();

  res.status(200).json(tasks)
});

app.post('/task', async (req, res) => {
  const data = req.body as Task;

  await prisma.task.create({
    data: {
      title: data.title,
      description: data.description,
      type: data.type,
    }
  });

  res.status(201).json({
    message: 'Task created successfully',
    task: {
      title: data.title,
      description: data.description,
    }
  });
})

app.put('/update', async (req, res) => {
  const data = req.body as Task;
  await prisma.task.update({
    where: {
      id: Number(data.id)
    },
    data: {
      status: data.status
    }
  })
});

export const server = app.listen(port, () => {
  console.log(`Server running on http://localhost:3000`);
});
