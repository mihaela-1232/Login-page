import { useState } from 'react';
import loginPageImg from '../images/loginPageImg.jpg';

const LoginPage = () => {
  const [token, setToken] = useState('');

  const handleSubmit = () => {
    if (token.trim() === '') return;
    localStorage.setItem('apiToken', token);
    setToken('');
    alert('Token saved!');
  };
  return (
    <div className="w-screen h-screen bg-green-600 flex justify-center items-center p-8">
      <div className="bg-white w-full max-w-5xl h-5/6 rounded-lg flex overflow-hidden shadow-lg">
        <div className="flex-1 flex flex-col justify-center gap-4 px-8">
          <h1 className="text-3xl font-bold text-black">Sign Up</h1>
          <h3 className="text-gray-500">Welcome to the good movies site</h3>
          <h4 className="text-gray-500">Auth token:</h4>
          <input
            type="text"
            placeholder="Enter API token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className="p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            onClick={handleSubmit}
            className="bg-green-600 text-white px-4 py-2 rounded font-bold w-max"
          >
            Sign In
          </button>
        </div>

        <div className="hidden md:flex">
          <img src={loginPageImg} alt="LoginPageImg" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
