import { useState } from 'react';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';
import { Activity } from 'lucide-react';

export function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black opacity-10"></div>

      <div className="absolute top-8 left-8 flex items-center gap-3 z-10">
        <div className="bg-white p-2 rounded-xl shadow-lg">
          <Activity className="w-8 h-8 text-blue-600" />
        </div>
        <div className="text-white">
          <h1 className="text-2xl font-bold">MediPredict AI</h1>
          <p className="text-sm opacity-90">Multi-Disease Prediction System</p>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {isLogin ? (
          <LoginForm onToggleForm={() => setIsLogin(false)} />
        ) : (
          <SignupForm onToggleForm={() => setIsLogin(true)} />
        )}
      </div>

      <div className="absolute bottom-8 left-0 right-0 text-center text-white z-10">
        <p className="text-sm opacity-90">
          Advanced AI-powered health predictions using neural networks
        </p>
      </div>
    </div>
  );
}