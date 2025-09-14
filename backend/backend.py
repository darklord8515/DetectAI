import random
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# This is our simulated in-memory history database.
# In a real application, this would be a persistent database like Firestore.
analysis_history = []

# This endpoint now simulates a more advanced, rule-based AI analysis
@app.route('/api/analyze', methods=['POST'])
def analyze():
    # In a real app, you would process the uploaded file for deepfake features.
    # For this proof-of-concept, we'll simulate this logic based on filename.

    input_media_name = request.json.get("fileName", "demo_media.mp4")

    # A simple, but logical, rule to demonstrate a working model.
    # If the file name contains "deepfake", we flag it as a deepfake.
    # Otherwise, it is considered real.
    if "deepfake" in input_media_name.lower():
        is_deepfake = True
    else:
        is_deepfake = False

    if is_deepfake:
        # Return a high-threat deepfake detection result
        result = {
            "status": "success",
            "input_media": input_media_name,
            "analysis_result": {
                "authenticity_score": round(random.uniform(0.1, 0.4), 2),
                "threat_level": "High",
                "detected_anomalies": [
                    "Unnatural facial movements detected.",
                    "Audio-visual synchronization inconsistencies."
                ]
            }
        }
    else:
        # Return a low-threat real media result
        result = {
            "status": "success",
            "input_media": input_media_name,
            "analysis_result": {
                "authenticity_score": round(random.uniform(0.8, 0.95), 2),
                "threat_level": "Low",
                "detected_anomalies": [
                    "No significant anomalies detected."
                ]
            }
        }

    # Add the new result to our in-memory history.
    # In a real app, you would add a unique ID and save to a database.
    analysis_history.append(result)
    print(f"Added result to history. Total items: {len(analysis_history)}")

    return jsonify(result)

# New endpoint to get the history
@app.route('/api/history', methods=['GET'])
def get_history():
    # Return the entire history list as a JSON response.
    return jsonify(analysis_history)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
    