import React, { useState } from 'react'
import TrendChart from '../components/TrendChart'
import DirectiveFeed from '../components/DirectiveFeed'
import Modal from '../components/Modal'

export default function AIPredictionsPage() {
  const [selectedModel, setSelectedModel] = useState(null)

  const handleViewModel = (model) => {
    setSelectedModel(model)
  }

  const handleRetrainModels = () => {
    alert('🤖 Retraining AI models\n\nCollecting latest data...\nEstimated time: 15 minutes\n\nYou will be notified when complete')
  }

  const handleOptimizeParameters = () => {
    alert('⚙️ Optimizing model parameters\n\nRunning hyperparameter tuning\nTesting 100+ configurations\n\nETA: 30 minutes')
  }

  const handleViewMetrics = () => {
    alert('📊 Opening Model Analytics Dashboard\n\nShowing:\n- Accuracy trends\n- Prediction confidence\n- Training history\n- Performance benchmarks')
  }

  const aiModels = [
    { name: 'Crowd Safety Predictor', accuracy: 94, status: 'Active', lastTrained: '2 hours ago' },
    { name: 'Traffic Flow Analyzer', accuracy: 89, status: 'Active', lastTrained: '4 hours ago' },
    { name: 'Incident Pattern Detector', accuracy: 92, status: 'Active', lastTrained: '1 hour ago' },
    { name: 'Emergency Route Optimizer', accuracy: 96, status: 'Standby', lastTrained: '6 hours ago' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">AI Predictions</h1>
        <p className="text-sm text-slate-500 dark:text-[#90adcb] mt-1">Advanced predictive analytics and machine learning insights</p>
      </div>

      {/* AI Model Status */}
      <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
        <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Active AI Models</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {aiModels.map((model) => (
            <div key={model.name} className="p-4 bg-slate-50 dark:bg-[#182634] rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{model.name}</h4>
                  <p className="text-xs text-slate-500 dark:text-[#90adcb] mt-1">Last trained: {model.lastTrained}</p>
                </div>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-bold ${
                  model.status === 'Active' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
                }`}>
                  {model.status}
                </span>
              </div>
              <div className="mb-2">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-500 dark:text-[#90adcb]">Accuracy</span>
                  <span className="font-bold text-slate-900 dark:text-white">{model.accuracy}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200 dark:bg-[#101a23] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-success rounded-full transition-all"
                    style={{ width: `${model.accuracy}%` }}
                  />
                </div>
              </div>
              <button 
                onClick={() => handleViewModel(model)}
                className="w-full mt-3 px-3 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
              >
                View Model Details
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Predictive Charts */}
      <TrendChart />

      {/* AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Pattern Recognition</h3>
          <div className="space-y-4">
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-2xl">psychology</span>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">Peak Hours Detected</h4>
                  <p className="text-sm text-slate-600 dark:text-[#90adcb]">
                    AI identified consistent crowd surge patterns between 2-4 PM on weekdays. Recommend increasing security units during this window.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-warning text-2xl">trending_up</span>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">Traffic Pattern Anomaly</h4>
                  <p className="text-sm text-slate-600 dark:text-[#90adcb]">
                    Unusual traffic buildup detected on Route C. ML model suggests implementing alternate routing within 30 minutes.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-success text-2xl">verified</span>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">Emergency Route Optimized</h4>
                  <p className="text-sm text-slate-600 dark:text-[#90adcb]">
                    AI successfully recalculated optimal emergency evacuation routes based on current crowd distribution.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Directive Feed */}
        <DirectiveFeed />
      </div>

      {/* Model Training */}
      <div className="rounded-xl border border-slate-200 dark:border-[#223649] bg-white dark:bg-[#101a23] p-5">
        <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Model Training & Optimization</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={handleRetrainModels}
            className="p-4 bg-slate-50 dark:bg-[#182634] rounded-lg hover:bg-slate-100 dark:hover:bg-[#223649] transition-colors"
          >
            <span className="material-symbols-outlined text-3xl text-primary mb-2">model_training</span>
            <h4 className="font-bold text-slate-900 dark:text-white mb-1">Retrain Models</h4>
            <p className="text-xs text-slate-500 dark:text-[#90adcb]">Update with latest data</p>
          </button>
          <button 
            onClick={handleOptimizeParameters}
            className="p-4 bg-slate-50 dark:bg-[#182634] rounded-lg hover:bg-slate-100 dark:hover:bg-[#223649] transition-colors"
          >
            <span className="material-symbols-outlined text-3xl text-warning mb-2">tune</span>
            <h4 className="font-bold text-slate-900 dark:text-white mb-1">Optimize Parameters</h4>
            <p className="text-xs text-slate-500 dark:text-[#90adcb]">Fine-tune performance</p>
          </button>
          <button 
            onClick={handleViewMetrics}
            className="p-4 bg-slate-50 dark:bg-[#182634] rounded-lg hover:bg-slate-100 dark:hover:bg-[#223649] transition-colors"
          >
            <span className="material-symbols-outlined text-3xl text-success mb-2">analytics</span>
            <h4 className="font-bold text-slate-900 dark:text-white mb-1">View Metrics</h4>
            <p className="text-xs text-slate-500 dark:text-[#90adcb]">Detailed analytics</p>
          </button>
        </div>
        </div>
  
        <Modal
          isOpen={!!selectedModel}
          onClose={() => setSelectedModel(null)}
          title={selectedModel?.name || 'Model Details'}
          size="lg"
        >
          {selectedModel && (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-slate-50 dark:bg-[#182634] rounded-lg">
                  <p className="text-xs text-slate-500 dark:text-[#90adcb] mb-1">Accuracy</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{selectedModel.accuracy}%</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-[#182634] rounded-lg">
                  <p className="text-xs text-slate-500 dark:text-[#90adcb] mb-1">Status</p>
                  <p className="text-lg font-bold text-success">{selectedModel.status}</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-[#182634] rounded-lg">
                  <p className="text-xs text-slate-500 dark:text-[#90adcb] mb-1">Last Trained</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{selectedModel.lastTrained}</p>
                </div>
              </div>
  
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-3">Model Architecture</h4>
                <div className="p-4 bg-slate-50 dark:bg-[#182634] rounded-lg space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-[#90adcb]">Algorithm</span>
                    <span className="font-medium text-slate-900 dark:text-white">Linear Regression</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-[#90adcb]">Input Features</span>
                    <span className="font-medium text-slate-900 dark:text-white">12</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-[#90adcb]">Training Samples</span>
                    <span className="font-medium text-slate-900 dark:text-white">50,000+</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-[#90adcb]">Prediction Window</span>
                    <span className="font-medium text-slate-900 dark:text-white">30 seconds</span>
                  </div>
                </div>
              </div>
  
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-3">Performance Metrics</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600 dark:text-[#90adcb]">Precision</span>
                      <span className="font-bold text-slate-900 dark:text-white">92%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 dark:bg-[#101a23] rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: '92%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600 dark:text-[#90adcb]">Recall</span>
                      <span className="font-bold text-slate-900 dark:text-white">89%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 dark:bg-[#101a23] rounded-full overflow-hidden">
                      <div className="h-full bg-success rounded-full" style={{ width: '89%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600 dark:text-[#90adcb]">F1 Score</span>
                      <span className="font-bold text-slate-900 dark:text-white">90%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 dark:bg-[#101a23] rounded-full overflow-hidden">
                      <div className="h-full bg-warning rounded-full" style={{ width: '90%' }} />
                    </div>
                  </div>
                </div>
              </div>
  
              <button className="w-full px-4 py-3 bg-primary text-white rounded-lg font-medium hover:bg-blue-600 transition-colors">
                Retrain This Model
              </button>
            </div>
          )}
        </Modal>
      </div>
  )
}