from flask import Flask, request, jsonify
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

otp_store = {}

@app.route("/send-otp", methods=["POST"])
def send_otp():
    data = request.json
    mobile = data.get("mobile")

    if not mobile:
        return jsonify({"error": "Mobile required"}), 400

    otp = str(random.randint(1000, 9999))
    otp_store[mobile] = otp

    print("Generated OTP:", otp)

    return jsonify({"message": "OTP sent"})

@app.route("/verify-otp", methods=["POST"])
def verify_otp():
    data = request.json
    mobile = data.get("mobile")
    entered_otp = data.get("otp")

    if otp_store.get(mobile) == entered_otp:
        return jsonify({"success": True})
    else:
        return jsonify({"success": False}), 401

if __name__ == "__main__":
    app.run(debug=True, port=5000)
