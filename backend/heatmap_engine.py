import numpy as np

class HeatmapEngine:
    def __init__(self, map_width=100, map_depth=100, grid_resolution=10):
        self.width = map_width
        self.depth = map_depth
        self.res = grid_resolution
        self.x_bins = np.linspace(0, map_width, grid_resolution + 1)
        self.z_bins = np.linspace(0, map_depth, grid_resolution + 1)

    def generate_heatmap(self, object_positions: list):
        if not object_positions:
            return np.zeros((self.res, self.res)).tolist()

        x_coords = [obj['x'] for obj in object_positions]
        z_coords = [obj['z'] for obj in object_positions]

        # Fast 2D Histogram
        heatmap, _, _ = np.histogram2d(x_coords, z_coords, bins=[self.x_bins, self.z_bins])

        # Normalize 0.0 to 1.0
        max_val = np.max(heatmap)
        if max_val > 0:
            heatmap = heatmap / max_val
            
        return heatmap.tolist()