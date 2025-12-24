import { useTasks } from '../store/taskContext';

const Header = () => {
  const { darkMode, toggleDarkMode } = useTasks();

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px',
      paddingBottom: '20px',
      borderBottom: '1px solid #ddd'
    }}>
      <h1>Task Tracker</h1>
      <button
        onClick={toggleDarkMode}
        style={{
          backgroundColor: darkMode ? '#555' : '#007bff',
          color: 'white',
          padding: '8px 16px'
        }}
      >
        {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>
    </header>
  );
};

export default Header;