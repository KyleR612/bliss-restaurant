import './App.css';
import { Link } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <h1>Welcome to Bliss Restaurant</h1>
      <p>Experience the finest dining with us!</p>
      <p className="member-link">
        <Link to="/signup">Click here</Link> to sign up for our membership program.
      </p>
    </div>
  );
}

export default App;
