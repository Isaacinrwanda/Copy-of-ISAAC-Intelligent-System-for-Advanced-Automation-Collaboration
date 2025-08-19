
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Spinner } from '../components/Spinner';
import { generateToDoList } from '../services/geminiService';
import type { Task } from '../types';
import { ICONS } from '../constants';

const Tasks: React.FC = () => {
    const [projectDescription, setProjectDescription] = useState('');
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateTasks = async () => {
        if (!projectDescription.trim()) {
            setError('Please enter a project description.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setTasks([]);

        try {
            const result = await generateToDoList(projectDescription);
            if (result && result.tasks) {
                 const tasksWithIds = result.tasks.map((task: Omit<Task, 'id'>) => ({
                    ...task,
                    id: Math.random().toString(36).substr(2, 9)
                }));
                setTasks(tasksWithIds);
            } else {
                 throw new Error("AI response did not contain tasks.");
            }
           
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    const toggleTaskCompletion = (taskId: string) => {
        setTasks(currentTasks =>
            currentTasks.map(task =>
                task.id === taskId ? { ...task, completed: !task.completed } : task
            )
        );
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>AI Task Generator</CardTitle>
                    <CardDescription>Describe your project or goal, and ISAAC will generate a to-do list for you.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex space-x-2">
                        <Input
                            placeholder="e.g., 'Launch a new marketing campaign for Q3'"
                            value={projectDescription}
                            onChange={(e) => setProjectDescription(e.target.value)}
                            disabled={isLoading}
                        />
                        <Button onClick={handleGenerateTasks} disabled={isLoading}>
                            {isLoading ? <Spinner size="sm" /> : <div className="flex items-center"><ICONS.SPARKLES className="w-4 h-4 mr-2"/>Generate</div>}
                        </Button>
                    </div>
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                </CardContent>
            </Card>

            {isLoading && (
                 <div className="flex justify-center p-8">
                    <Spinner />
                </div>
            )}
            
            {tasks.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle>Your To-Do List</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            {tasks.map((task) => (
                                <li key={task.id} className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={task.completed}
                                        onChange={() => toggleTaskCompletion(task.id)}
                                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                    />
                                    <label className={`ml-3 block text-sm font-medium ${task.completed ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                                        {task.text}
                                    </label>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};

export default Tasks;
