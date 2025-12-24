import { useState } from 'react';
import { useTasks } from '../store/taskContext';

const TaskInput = () => {
  const [taskText, setTaskText] = useState('');
  const { addTask } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskText.trim()) {
      addTask(taskText);
      setTaskText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{
      display: 'flex',
      gap: '10px',
      marginBottom: '30px'
    }}>
      <input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        placeholder="Enter a new task..."
        style={{
          flex: 1,
          minWidth: '200px'
        }}
      />
      <button
        type="submit"
        style={{
          backgroundColor: '#28a745',
          color: 'white',
          minWidth: '100px'
        }}
        disabled={!taskText.trim()}
      >
        Add Task
      </button>
    </form>
  );
};

export default TaskInput;