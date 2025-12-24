import { useTasks } from '../store/taskContext';
import TaskItem from './TaskItem';

const TaskList = () => {
  const { tasks } = useTasks();

  if (tasks.length === 0) {
    return (
      <p style={{ textAlign: 'center', color: '#666', marginTop: '20px' }}>
        No tasks yet. Add your first task above!
      </p>
    );
  }

  return (
    <div>
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;