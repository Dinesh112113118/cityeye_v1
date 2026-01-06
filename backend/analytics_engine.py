import numpy as np
from collections import deque
from datetime import datetime, timedelta

class PredictiveRiskEngine:
    def __init__(self, window_size=30, prediction_horizon=10):
        """
        :param window_size: Number of past data points to keep (e.g., last 30 readings).
        :param prediction_horizon: How many steps into the future to predict.
        """
        self.window_size = window_size
        self.prediction_horizon = prediction_horizon
        # Deque is highly efficient for appending/popping from ends
        self.timestamps = deque(maxlen=window_size)
        self.values = deque(maxlen=window_size)

    def add_data_point(self, value: float):
        """Ingest live metric (e.g., current crowd count)."""
        now = datetime.now()
        self.timestamps.append(now.timestamp())
        self.values.append(value)

    def predict(self):
        """
        Performs Linear Regression on the current window.
        Returns: {
            "current_trend": "increasing" | "decreasing" | "stable",
            "predicted_value": float,
            "risk_level": "low" | "medium" | "high"
        }
        """
        if len(self.values) < 5:
            return None  # Not enough data yet

        # 1. Convert to Numpy arrays for speed
        x = np.array(self.timestamps)
        y = np.array(self.values)

        # 2. Normalize Time (X-axis) to start at 0 for numerical stability
        x_norm = x - x[0]

        # 3. Fast Linear Regression (Polynomial fit of degree 1)
        # Slope (m) and Intercept (c) where y = mx + c
        slope, intercept = np.polyfit(x_norm, y, 1)

        # 4. Predict Future Value
        # Future time = last timestamp + (horizon * average_interval) - start timestamp
        avg_interval = np.mean(np.diff(x)) if len(x) > 1 else 1.0
        future_x = x_norm[-1] + (self.prediction_horizon * avg_interval)
        
        predicted_y = (slope * future_x) + intercept

        # 5. Determine Trend and Risk
        trend = "stable"
        if slope > 0.1: trend = "increasing"
        elif slope < -0.1: trend = "decreasing"

        # Simple threshold logic (You can adjust these thresholds)
        risk = "low"
        if predicted_y > 100: risk = "critical"  # Example threshold
        elif predicted_y > 75: risk = "high"
        elif predicted_y > 50: risk = "medium"

        return {
            "slope": round(slope, 4),
            "trend": trend,
            "predicted_value": max(0, round(predicted_y, 2)), # No negative counts
            "risk_level": risk,
            "forecast_time": (datetime.now() + timedelta(seconds=self.prediction_horizon * avg_interval)).isoformat()
        }