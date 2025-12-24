import { useTasks } from '../store/taskContext';

const TaskItem = ({ task }) => {
  const { deleteTask, toggleTask, darkMode } = useTasks();

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px',
      marginBottom: '10px',
      backgroundColor: darkMode ? '#333' : 'white',
      borderRadius: '6px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      textDecoration: task.completed ? 'line-through' : 'none',
      opacity: task.completed ? 0.7 : 1
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          style={{ width: '18px', height: '18px' }}
        />
        <span>{task.text}</span>
      </div>
      <button
        onClick={() => deleteTask(task.id)}
        style={{
          backgroundColor: '#dc3545',
          color: 'white',
          padding: '6px 12px'
        }}
      >
        Delete
      </button>
    </div>
  );
};

export default TaskItem;