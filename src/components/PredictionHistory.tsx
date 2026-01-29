import { useState, useEffect } from 'react';
import { Calendar, Activity, Heart, Brain, TrendingUp, Download } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, Prediction } from '../lib/supabase';

export function PredictionHistory() {
  const { user } = useAuth();
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'diabetes' | 'heart_disease' | 'parkinsons'>('all');

  useEffect(() => {
    fetchPredictions();
  }, [user]);

  const fetchPredictions = async () => {
    if (!user) return;
    setLoading(true);

    const { data, error } = await supabase
      .from('predictions')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching predictions:', error);
    } else {
      setPredictions(data || []);
    }
    setLoading(false);
  };

  const getDiseaseIcon = (diseaseType: string) => {
    switch (diseaseType) {
      case 'diabetes':
        return <Activity className="w-5 h-5" />;
      case 'heart_disease':
        return <Heart className="w-5 h-5" />;
      case 'parkinsons':
        return <Brain className="w-5 h-5" />;
      default:
        return <Activity className="w-5 h-5" />;
    }
  };

  const getDiseaseColor = (diseaseType: string) => {
    switch (diseaseType) {
      case 'diabetes':
        return 'from-rose-500 to-pink-600';
      case 'heart_disease':
        return 'from-red-500 to-rose-600';
      case 'parkinsons':
        return 'from-violet-500 to-purple-600';
      default:
        return 'from-blue-500 to-cyan-600';
    }
  };

  const getDiseaseName = (diseaseType: string) => {
    switch (diseaseType) {
      case 'diabetes':
        return 'Diabetes';
      case 'heart_disease':
        return 'Heart Disease';
      case 'parkinsons':
        return "Parkinson's";
      default:
        return diseaseType;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const filteredPredictions = filter === 'all'
    ? predictions
    : predictions.filter(p => p.disease_type === filter);

  const downloadAsCSV = () => {
    const headers = ['Date', 'Disease Type', 'Result', 'Confidence'];
    const rows = filteredPredictions.map(p => [
      formatDate(p.created_at),
      getDiseaseName(p.disease_type),
      p.result,
      `${(p.confidence * 100).toFixed(1)}%`,
    ]);

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `predictions-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-2 rounded-lg">
            <Calendar className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Prediction History</h2>
        </div>
        <button
          onClick={downloadAsCSV}
          disabled={filteredPredictions.length === 0}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-200 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      <div className="flex gap-2 mb-6 flex-wrap">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg font-medium transition duration-200 ${
            filter === 'all'
              ? 'bg-blue-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All Predictions
        </button>
        <button
          onClick={() => setFilter('diabetes')}
          className={`px-4 py-2 rounded-lg font-medium transition duration-200 flex items-center gap-2 ${
            filter === 'diabetes'
              ? 'bg-rose-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Activity className="w-4 h-4" />
          Diabetes
        </button>
        <button
          onClick={() => setFilter('heart_disease')}
          className={`px-4 py-2 rounded-lg font-medium transition duration-200 flex items-center gap-2 ${
            filter === 'heart_disease'
              ? 'bg-red-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Heart className="w-4 h-4" />
          Heart Disease
        </button>
        <button
          onClick={() => setFilter('parkinsons')}
          className={`px-4 py-2 rounded-lg font-medium transition duration-200 flex items-center gap-2 ${
            filter === 'parkinsons'
              ? 'bg-violet-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Brain className="w-4 h-4" />
          Parkinson's
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-4 border-blue-500 mb-4"></div>
          <p className="text-gray-600">Loading predictions...</p>
        </div>
      ) : filteredPredictions.length === 0 ? (
        <div className="text-center py-12">
          <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">No predictions found</p>
          <p className="text-gray-500">Start by making a prediction to see your history</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPredictions.map((prediction) => (
            <div
              key={prediction.id}
              className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition duration-200"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className={`bg-gradient-to-br ${getDiseaseColor(prediction.disease_type)} p-3 rounded-lg text-white`}>
                    {getDiseaseIcon(prediction.disease_type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold text-gray-800">
                        {getDiseaseName(prediction.disease_type)}
                      </h3>
                      <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                        prediction.result.includes('Positive')
                          ? 'bg-red-100 text-red-700'
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {prediction.result}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      {formatDate(prediction.created_at)}
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-3">
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Confidence</p>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                prediction.result.includes('Positive')
                                  ? 'bg-red-500'
                                  : 'bg-green-500'
                              }`}
                              style={{ width: `${(prediction.confidence * 100)}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold text-gray-700">
                            {(prediction.confidence * 100).toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </div>

                    {Object.keys(prediction.input_data).length > 0 && (
                      <details className="cursor-pointer">
                        <summary className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                          View Input Parameters
                        </summary>
                        <div className="mt-3 grid grid-cols-2 md:grid-cols-3 gap-3 text-sm bg-gray-50 p-4 rounded-lg">
                          {Object.entries(prediction.input_data).map(([key, value]) => (
                            <div key={key}>
                              <p className="text-gray-600 font-medium capitalize">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </p>
                              <p className="text-gray-800 font-semibold">{typeof value === 'number' ? value.toFixed(2) : value}</p>
                            </div>
                          ))}
                        </div>
                      </details>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredPredictions.length > 0 && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100">
          <div>
            <p className="text-gray-600 text-sm mb-1">Total Predictions</p>
            <p className="text-3xl font-bold text-blue-600">{filteredPredictions.length}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm mb-1">Risk Detected</p>
            <p className="text-3xl font-bold text-red-600">
              {filteredPredictions.filter(p => p.result.includes('Positive')).length}
            </p>
          </div>
          <div>
            <p className="text-gray-600 text-sm mb-1">Low Risk</p>
            <p className="text-3xl font-bold text-green-600">
              {filteredPredictions.filter(p => p.result.includes('Negative')).length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}