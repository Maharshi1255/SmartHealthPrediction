import { useState } from 'react';
import { Activity } from 'lucide-react';
import { predictDiabetes, DiabetesInput } from '../utils/neuralNetwork';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export function DiabetesPrediction() {
  const { user } = useAuth();
  const [formData, setFormData] = useState<DiabetesInput>({
    pregnancies: 0,
    glucose: 120,
    bloodPressure: 70,
    skinThickness: 20,
    insulin: 79,
    bmi: 25,
    diabetesPedigree: 0.5,
    age: 30,
  });
  const [result, setResult] = useState<{ result: string; confidence: number } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (field: keyof DiabetesInput, value: string) => {
    setFormData({ ...formData, [field]: parseFloat(value) || 0 });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const prediction = predictDiabetes(formData);
    setResult(prediction);

    if (user) {
      await supabase.from('predictions').insert({
        user_id: user.id,
        disease_type: 'diabetes',
        input_data: formData,
        result: prediction.result,
        confidence: prediction.confidence,
      });
    }

    setLoading(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gradient-to-br from-rose-500 to-pink-600 p-2 rounded-lg">
          <Activity className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Diabetes Prediction</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Number of Pregnancies
            </label>
            <input
              type="number"
              value={formData.pregnancies}
              onChange={(e) => handleChange('pregnancies', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none"
              min="0"
              step="1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Glucose Level (mg/dL)
            </label>
            <input
              type="number"
              value={formData.glucose}
              onChange={(e) => handleChange('glucose', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none"
              min="0"
              step="1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Blood Pressure (mm Hg)
            </label>
            <input
              type="number"
              value={formData.bloodPressure}
              onChange={(e) => handleChange('bloodPressure', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none"
              min="0"
              step="1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Skin Thickness (mm)
            </label>
            <input
              type="number"
              value={formData.skinThickness}
              onChange={(e) => handleChange('skinThickness', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none"
              min="0"
              step="1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Insulin Level (μU/mL)
            </label>
            <input
              type="number"
              value={formData.insulin}
              onChange={(e) => handleChange('insulin', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none"
              min="0"
              step="1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              BMI (Body Mass Index)
            </label>
            <input
              type="number"
              value={formData.bmi}
              onChange={(e) => handleChange('bmi', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none"
              min="0"
              step="0.1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Diabetes Pedigree Function
            </label>
            <input
              type="number"
              value={formData.diabetesPedigree}
              onChange={(e) => handleChange('diabetesPedigree', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none"
              min="0"
              step="0.01"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Age (years)
            </label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => handleChange('age', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none"
              min="1"
              step="1"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-rose-500 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-rose-600 hover:to-pink-700 transition duration-200 shadow-md hover:shadow-lg disabled:opacity-50"
        >
          {loading ? 'Analyzing...' : 'Predict Diabetes Risk'}
        </button>
      </form>

      {result && (
        <div className={`mt-6 p-6 rounded-xl ${result.result.includes('Positive') ? 'bg-red-50 border-2 border-red-200' : 'bg-green-50 border-2 border-green-200'}`}>
          <h3 className="text-xl font-bold mb-2 text-gray-800">Prediction Result</h3>
          <p className={`text-lg font-semibold ${result.result.includes('Positive') ? 'text-red-700' : 'text-green-700'}`}>
            {result.result}
          </p>
          <p className="text-gray-600 mt-2">
            Confidence: {(result.confidence * 100).toFixed(1)}%
          </p>
        </div>
      )}
    </div>
  );
}