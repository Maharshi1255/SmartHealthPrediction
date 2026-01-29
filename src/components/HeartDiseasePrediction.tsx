import { useState } from 'react';
import { Heart } from 'lucide-react';
import { predictHeartDisease, HeartDiseaseInput } from '../utils/neuralNetwork';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export function HeartDiseasePrediction() {
  const { user } = useAuth();
  const [formData, setFormData] = useState<HeartDiseaseInput>({
    age: 50,
    sex: 1,
    chestPain: 0,
    restingBP: 120,
    cholesterol: 200,
    fastingBS: 0,
    restingECG: 0,
    maxHR: 150,
    exerciseAngina: 0,
    oldpeak: 0,
    stSlope: 1,
  });
  const [result, setResult] = useState<{ result: string; confidence: number } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (field: keyof HeartDiseaseInput, value: string) => {
    setFormData({ ...formData, [field]: parseFloat(value) || 0 });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const prediction = predictHeartDisease(formData);
    setResult(prediction);

    if (user) {
      await supabase.from('predictions').insert({
        user_id: user.id,
        disease_type: 'heart_disease',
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
        <div className="bg-gradient-to-br from-red-500 to-rose-600 p-2 rounded-lg">
          <Heart className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Heart Disease Prediction</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => handleChange('age', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
              min="1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sex</label>
            <select
              value={formData.sex}
              onChange={(e) => handleChange('sex', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
            >
              <option value="0">Female</option>
              <option value="1">Male</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Chest Pain Type</label>
            <select
              value={formData.chestPain}
              onChange={(e) => handleChange('chestPain', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
            >
              <option value="0">Typical Angina</option>
              <option value="1">Atypical Angina</option>
              <option value="2">Non-anginal Pain</option>
              <option value="3">Asymptomatic</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Resting Blood Pressure (mm Hg)
            </label>
            <input
              type="number"
              value={formData.restingBP}
              onChange={(e) => handleChange('restingBP', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Cholesterol (mg/dL)
            </label>
            <input
              type="number"
              value={formData.cholesterol}
              onChange={(e) => handleChange('cholesterol', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fasting Blood Sugar
            </label>
            <select
              value={formData.fastingBS}
              onChange={(e) => handleChange('fastingBS', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
            >
              <option value="0">≤ 120 mg/dL</option>
              <option value="1">&gt; 120 mg/dL</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Resting ECG</label>
            <select
              value={formData.restingECG}
              onChange={(e) => handleChange('restingECG', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
            >
              <option value="0">Normal</option>
              <option value="1">ST-T Wave Abnormality</option>
              <option value="2">Left Ventricular Hypertrophy</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Max Heart Rate
            </label>
            <input
              type="number"
              value={formData.maxHR}
              onChange={(e) => handleChange('maxHR', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Exercise Induced Angina
            </label>
            <select
              value={formData.exerciseAngina}
              onChange={(e) => handleChange('exerciseAngina', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
            >
              <option value="0">No</option>
              <option value="1">Yes</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Oldpeak</label>
            <input
              type="number"
              value={formData.oldpeak}
              onChange={(e) => handleChange('oldpeak', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
              min="0"
              step="0.1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ST Slope</label>
            <select
              value={formData.stSlope}
              onChange={(e) => handleChange('stSlope', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
            >
              <option value="0">Upsloping</option>
              <option value="1">Flat</option>
              <option value="2">Downsloping</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-red-500 to-rose-600 text-white py-3 rounded-lg font-semibold hover:from-red-600 hover:to-rose-700 transition duration-200 shadow-md hover:shadow-lg disabled:opacity-50"
        >
          {loading ? 'Analyzing...' : 'Predict Heart Disease Risk'}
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