import { Link } from 'react-router-dom';
import { useTasks } from '../store/taskContext';
import Header from '../components/Header';

const Stats = () => {
  const { stats, tasks, darkMode } = useTasks();

  const progress = stats.total > 0 ? (stats.completed / stats.total) * 100 : 0;

  return (
    <div className="container">
      <Header />
      
      <div style={{
        backgroundColor: darkMode ? '#333' : 'white',
        padding: '25px',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ marginBottom: '20px', textAlign: 'center' }}>Task Statistics</h2>
        
        <div style={{ 
          marginBottom: '30px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px'
        }}>
          <div style={{
            textAlign: 'center',
            padding: '20px',
            backgroundColor: darkMode ? '#444' : '#e9ecef',
            borderRadius: '6px'
          }}>
            <h3 style={{ fontSize: '48px', marginBottom: '10px' }}>{stats.total}</h3>
            <p>Total Tasks</p>
          </div>
          
          <div style={{
            textAlign: 'center',
            padding: '20px',
            backgroundColor: darkMode ? '#444' : '#e9ecef',
            borderRadius: '6px'
          }}>
            <h3 style={{ fontSize: '48px', marginBottom: '10px', color: '#28a745' }}>{stats.completed}</h3>
            <p>Completed</p>
          </div>
          
          <div style={{
            textAlign: 'center',
            padding: '20px',
            backgroundColor: darkMode ? '#444' : '#e9ecef',
            borderRadius: '6px'
          }}>
            <h3 style={{ fontSize: '48px', marginBottom: '10px', color: '#ffc107' }}>{stats.remaining}</h3>
            <p>Remaining</p>
          </div>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '10px' }}>Progress</h3>
          <div style={{
            height: '20px',
            backgroundColor: darkMode ? '#555' : '#e9ecef',
            borderRadius: '10px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${progress}%`,
              height: '100%',
              backgroundColor: '#28a745',
              transition: 'width 0.3s'
            }}></div>
          </div>
          <p style={{ textAlign: 'center', marginTop: '10px' }}>{progress.toFixed(1)}% Complete</p>
        </div>

        {stats.total > 0 && (
          <div style={{ marginTop: '30px' }}>
            <h3 style={{ marginBottom: '15px' }}>Task Breakdown</h3>
            <ul style={{ listStyle: 'none' }}>
              <li>✅ Completed: {stats.completed} task(s)</li>
              <li>⏳ Pending: {stats.remaining} task(s)</li>
            </ul>
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <Link to="/">
            <button style={{
              backgroundColor: '#007bff',
              color: 'white',
              padding: '10px 20px'
            }}>
              ← Back to Tasks
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Stats;