from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()


app = Flask(__name__)
CORS(app)

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("models/gemini-flash-latest")

@app.route("/plan", methods=["POST"])
def generate_plan():

    try:
        data = request.get_json()

        destination_city = data.get('destination_city', '')
        destination_state = data.get('destination_state', '')
        start_date = data.get('start_date', '')
        end_date = data.get('end_date', '')
        travel_group = data.get('travel_group', '')
        food_preference = data.get('food_preference', '')
        stay_type = data.get('stay_type', '')
        reason_for_stay = data.get('reason_for_stay', '')

        #Custom Prompt
        prompt = f"""
You MUST return ONLY valid JSON.
NEVER output text outside JSON.
NEVER use markdown.
NEVER add or remove keys.

NOTE: If any field is missing, return empty string "".

JSON Schema:
{{
  "destination_summary": {{
    "city": "",
    "state": "",
    "duration": "",
    "traveler_type": "",
    "food_preference": "",
    "stay_preference": "",
    "interest_focus": ""
  }},
  "suggested_itinerary": [
    {{
      "day": "",
      "morning": "",
      "afternoon": "",
      "evening": "",
      "estimated_cost_transport": ""
    }}
  ],
  "places_to_visit": [
    {{
      "name": "",
      "interest": "",
      "avg_entry_price": ""
    }}
  ],
  "food_recommendations": [
    {{
      "dish": "",
      "type": "",
      "description": ""
    }}
  ],
  "stay_options": [
    {{
      "name": "",
      "type": "",
      "price_range": ""
    }}
  ]
}}

Fill it with:
City = {destination_city}
State = {destination_state}
Start = {start_date}
End = {end_date}
Group = {travel_group}
Food = {food_preference}
Stay = {stay_type}
Reason = {reason_for_stay}

Return ONLY the JSON.
"""

        gemini_response = model.generate_content(prompt)
        output_text = gemini_response.text

        print("\n---- RAW GEMINI OUTPUT ----")
        print(output_text)
        print("---------------------------\n")

        return jsonify({"plan": output_text})

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(port=5000, debug=True)