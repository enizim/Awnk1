import json

def get_emergency_response(emergency_type, lat, lon):
    """
    Handles a medical emergency by returning priority, first-aid instructions, 
    and required SCFHS certifications.
    """
    
    # Predefined medical emergency data
    emergency_database = {
        "Cardiac Arrest": {
            "priority": "Critical",
            "first_aid": [
                "Call for an AED immediately.",
                "Start high-quality CPR (30 compressions, 2 breaths).",
                "Ensure the person is on a flat, hard surface."
            ],
            "certifications": ["BLS (Basic Life Support)", "ACLS (Advanced Cardiovascular Life Support)"]
        },
        "Severe Bleeding": {
            "priority": "High",
            "first_aid": [
                "Apply direct pressure to the wound with a clean cloth.",
                "Elevate the limb if possible.",
                "Apply a tourniquet if bleeding doesn't stop and you are trained."
            ],
            "certifications": ["BLS (Basic Life Support)", "PHTLS (Prehospital Trauma Life Support)"]
        },
        "Stroke": {
            "priority": "Critical",
            "first_aid": [
                "Perform the FAST test (Face, Arms, Speech, Time).",
                "Keep the person calm and monitor breathing.",
                "Do not give them anything to eat or drink."
            ],
            "certifications": ["BLS (Basic Life Support)", "Stroke Care Certification"]
        },
        "Asthma Attack": {
            "priority": "Medium-High",
            "first_aid": [
                "Help the person sit upright.",
                "Assist with their rescue inhaler if available.",
                "Loosen tight clothing."
            ],
            "certifications": ["BLS (Basic Life Support)"]
        }
    }

    # Default response if emergency type is unknown
    default_response = {
        "priority": "Medium",
        "first_aid": ["Stay with the patient.", "Monitor vital signs.", "Wait for professional medical help."],
        "certifications": ["BLS (Basic Life Support)"]
    }

    # Get data from database or use default
    data = emergency_database.get(emergency_type, default_response)

    # Construct the JSON object
    response = {
        "emergency_type": emergency_type,
        "location": {
            "latitude": lat,
            "longitude": lon
        },
        "priority_level": data["priority"],
        "first_aid_instructions": data["first_aid"],
        "required_certifications": data["certifications"]
    }

    return json.dumps(response, indent=4, ensure_ascii=False)

if __name__ == "__main__":
    # Example usage:
    emergency = "Cardiac Arrest"
    latitude = 24.7136
    longitude = 46.6753
    
    print(get_emergency_response(emergency, latitude, longitude))
