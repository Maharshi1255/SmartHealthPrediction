import { useState } from 'react';
import { Brain } from 'lucide-react';
import { predictParkinsons, ParkinsonsInput } from '../utils/neuralNetwork';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export function ParkinsonsPrediction() {
  const { user } = useAuth();
  const [formData, setFormData] = useState<ParkinsonsInput>({
    mdvpFo: 150,
    mdvpFhi: 180,
    mdvpFlo: 120,
    mdvpJitter: 0.005,
    mdvpShimmer: 0.03,
    nhr: 0.02,
    hnr: 20,
    rpde: 0.5,
    dfa: 0.7,
    spread1: -5,
    spread2: 0.2,
    ppe: 0.2,
  });
  const [result, setResult] = useState<{ result: string; confidence: number } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (field: keyof ParkinsonsInput, value: string) => {
    setFormData({ ...formData, [field]: parseFloat(value) || 0 });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const prediction = predictParkinsons(formData);
    setResult(prediction);

    if (user) {
      await supabase.from('predictions').insert({
        user_id: user.id,
        disease_type: 'parkinsons',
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
        <div className="bg-gradient-to-br from-violet-500 to-purple-600 p-2 rounded-lg">
          <Brain className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Parkinson's Prediction</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              MDVP:Fo(Hz)
            </label>
            <input
              type="number"
              value={formData.mdvpFo}
              onChange={(e) => handleChange('mdvpFo', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none"
              step="0.001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              MDVP:Fhi(Hz)
            </label>
            <input
              type="number"
              value={formData.mdvpFhi}
              onChange={(e) => handleChange('mdvpFhi', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none"
              step="0.001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              MDVP:Flo(Hz)
            </label>
            <input
              type="number"
              value={formData.mdvpFlo}
              onChange={(e) => handleChange('mdvpFlo', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none"
              step="0.001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              MDVP:Jitter(%)
            </label>
            <input
              type="number"
              value={formData.mdvpJitter}
              onChange={(e) => handleChange('mdvpJitter', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none"
              step="0.00001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              MDVP:Shimmer
            </label>
            <input
              type="number"
              value={formData.mdvpShimmer}
              onChange={(e) => handleChange('mdvpShimmer', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none"
              step="0.00001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">NHR</label>
            <input
              type="number"
              value={formData.nhr}
              onChange={(e) => handleChange('nhr', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none"
              step="0.00001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">HNR</label>
            <input
              type="number"
              value={formData.hnr}
              onChange={(e) => handleChange('hnr', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none"
              step="0.001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">RPDE</label>
            <input
              type="number"
              value={formData.rpde}
              onChange={(e) => handleChange('rpde', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none"
              step="0.000001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">DFA</label>
            <input
              type="number"
              value={formData.dfa}
              onChange={(e) => handleChange('dfa', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none"
              step="0.000001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Spread1</label>
            <input
              type="number"
              value={formData.spread1}
              onChange={(e) => handleChange('spread1', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none"
              step="0.000001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Spread2</label>
            <input
              type="number"
              value={formData.spread2}
              onChange={(e) => handleChange('spread2', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none"
              step="0.000001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">PPE</label>
            <input
              type="number"
              value={formData.ppe}
              onChange={(e) => handleChange('ppe', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none"
              step="0.000001"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-violet-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-violet-600 hover:to-purple-700 transition duration-200 shadow-md hover:shadow-lg disabled:opacity-50"
        >
          {loading ? 'Analyzing...' : "Predict Parkinson's Risk"}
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