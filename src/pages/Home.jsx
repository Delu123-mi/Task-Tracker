import Header from '../components/Header';
import TaskInput from '../components/TaskInput';
import TaskList from '../components/TaskList';
import { Link } from 'react-router-dom';
import { useTasks } from '../store/taskContext';

const Home = () => {
  const { stats } = useTasks();

  return (
    <div className="container">
      <Header />
      <TaskInput />
      <TaskList />
      
      <div style={{
        marginTop: '30px',
        paddingTop: '20px',
        borderTop: '1px solid #ddd',
        textAlign: 'center'
      }}>
        <p>Total Tasks: {stats.total} | Completed: {stats.completed} | Remaining: {stats.remaining}</p>
        <Link to="/stats">
          <button style={{
            marginTop: '10px',
            backgroundColor: '#6c757d',
            color: 'white'
          }}>
            View Detailed Stats →
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Home;