import { useState } from 'react';
import { authService } from '@/services/authService';

const LoginTest = () => {
  const [result, setResult] = useState<string>('');

  const testLogin = async () => {
    try {
      setResult('Testing login...');
      const response = await authService.login({
        email: 'admin@gmail.com',
        password: 'admin123'
      });
      setResult(`Success: ${JSON.stringify(response, null, 2)}`);
    } catch (error: any) {
      setResult(`Error: ${JSON.stringify(error, null, 2)}`);
    }
  };

  return (
    <div className="p-4 bg-gray-100 rounded">
      <h3 className="font-bold mb-2">Login API Test</h3>
      <button 
        onClick={testLogin}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      >
        Test Login
      </button>
      <pre className="bg-white p-2 rounded text-xs overflow-auto max-h-96">
        {result}
      </pre>
    </div>
  );
};

export default LoginTest;
