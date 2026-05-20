import './App.css';
import { Link } from 'react-router-dom';

function Signup() {
  return (
    <div className="App">
      <h1>Sign Up for Our Membership Program</h1>
      <p>Join us today and start earning rewards!</p>
      <p>
        <Link to="/">Back to Home</Link>
      </p>
    </div>
  );
}

export default Signup;
