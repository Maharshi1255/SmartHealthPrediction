import { useState } from 'react';
import { LogOut, Activity, Heart, Brain, History } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { DiabetesPrediction } from './DiabetesPrediction';
import { HeartDiseasePrediction } from './HeartDiseasePrediction';
import { ParkinsonsPrediction } from './ParkinsonsPrediction';
import { PredictionHistory } from './PredictionHistory';

type DiseaseType = 'diabetes' | 'heart' | 'parkinsons';
type TabType = 'predict' | 'history';

export function Dashboard() {
  const { signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>('predict');
  const [selectedDisease, setSelectedDisease] = useState<DiseaseType>('diabetes');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      <nav className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-2 rounded-xl">
                <Activity className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">MediPredict AI</h1>
                <p className="text-sm text-gray-600">Multi-Disease Prediction System</p>
              </div>
            </div>
            <button
              onClick={signOut}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-200 shadow-md hover:shadow-lg"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('predict')}
            className={`flex items-center gap-2 px-6 py-3 font-semibold border-b-2 transition duration-200 ${
              activeTab === 'predict'
                ? 'text-blue-600 border-blue-600'
                : 'text-gray-600 border-transparent hover:text-gray-800'
            }`}
          >
            <Activity className="w-5 h-5" />
            Make Prediction
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex items-center gap-2 px-6 py-3 font-semibold border-b-2 transition duration-200 ${
              activeTab === 'history'
                ? 'text-blue-600 border-blue-600'
                : 'text-gray-600 border-transparent hover:text-gray-800'
            }`}
          >
            <History className="w-5 h-5" />
            History & Results
          </button>
        </div>

        {activeTab === 'predict' ? (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Select Disease</h2>
                <div className="space-y-3">
                  <button
                    onClick={() => setSelectedDisease('diabetes')}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl transition duration-200 ${
                      selectedDisease === 'diabetes'
                        ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Activity className="w-5 h-5" />
                    <span className="font-semibold">Diabetes</span>
                  </button>

                  <button
                    onClick={() => setSelectedDisease('heart')}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl transition duration-200 ${
                      selectedDisease === 'heart'
                        ? 'bg-gradient-to-r from-red-500 to-rose-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Heart className="w-5 h-5" />
                    <span className="font-semibold">Heart Disease</span>
                  </button>

                  <button
                    onClick={() => setSelectedDisease('parkinsons')}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl transition duration-200 ${
                      selectedDisease === 'parkinsons'
                        ? 'bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Brain className="w-5 h-5" />
                    <span className="font-semibold">Parkinson's</span>
                  </button>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <h3 className="font-semibold text-blue-900 mb-2">About Neural Network</h3>
                  <p className="text-sm text-blue-800">
                    Our system uses a two-layered neural network with sigmoid activation functions to analyze your health data and provide accurate predictions.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              {selectedDisease === 'diabetes' && <DiabetesPrediction />}
              {selectedDisease === 'heart' && <HeartDiseasePrediction />}
              {selectedDisease === 'parkinsons' && <ParkinsonsPrediction />}
            </div>
          </div>
        ) : (
          <PredictionHistory />
        )}
      </div>
    </div>
  );
}