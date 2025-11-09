from flask import Flask, request, jsonify
import joblib
import numpy as np

app = Flask(__name__)

model = joblib.load("leave_model.pkl")
le_type = joblib.load("le_type.pkl")
scaler = joblib.load("scaler.pkl")

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        leave_type = data.get("leave_type")
        duration = data.get("duration")
        attendance = data.get("attendance_percentage")
        previous = data.get("previous_leaves")

        if leave_type is None or duration is None or attendance is None or previous is None:
            return jsonify({"error": "Missing required fields"}), 400

        duration = float(duration)
        attendance = float(attendance)
        previous = float(previous)

        leave_type_encoded = le_type.transform([leave_type])[0]
        features = np.array([[leave_type_encoded, duration, attendance, previous]])
        features_scaled = scaler.transform(features)

        prediction = model.predict(features_scaled)[0]
        probability = model.predict_proba(features_scaled)[0][int(prediction)]

        result = {
            "prediction": "Approved" if prediction == 1 else "Rejected",
            "confidence": round(probability * 100, 2)
        }

        return jsonify(result), 200

    except Exception as e:
        print("Error:", e)
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
