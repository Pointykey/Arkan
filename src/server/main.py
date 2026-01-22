import os
import requests
import json

#from dotenv import load_dotenv
#load_dotenv()

api_key = os.getenv("PLACES_API_KEY")

def nearby_mosques(context):
    try:

        data = json.loads(context.req.body_raw or "{}")
        lat = data.get("lat", 0)
        lng = data.get("lng", 0)
        radius = 1000
        place_type = "mosque"

        if not api_key:
            return context.res.text("Missing PLACES_API_KEY", 500)


        url = f"https://maps.googleapis.com/maps/api/place/nearbysearch/json?location={lat},{lng}&radius={radius}&type={place_type}&key={api_key}"
        response = requests.get(url)
        result = response.json()

        return context.res.json(result)
    except Exception as e:
        return context.res.json({"error": str(e)}, 500)

def suggestion_api(context):
    try:
        data = json.loads(context.req.body_raw or "{}")
        query = data.get("input", "mosques in Chandwara, Muzaffarpur, Bihar")
        lat = data.get("lat", 0)
        lng = data.get("lng", 0)
        radius = 1000
        place_type = "mosque"
        

        if not api_key:
            return context.res.text("Missing PLACES_API_KEY", 500)

        
        url = f"https://maps.googleapis.com/maps/api/place/autocomplete/json?input={query}&types=establishment&key={api_key}&locationbias=circle:{radius}@{lat},{lng}&components=country:in&type={place_type}"
        response = requests.get(url)
        result = response.json()

        return context.res.json(result)
    except Exception as e:
        return context.res.json({"error": str(e)}, 500)
    

def main(context):

    data = json.loads(context.req.body_raw or "{}")
    method = data.get("method", "")
    path = data.get("path", "")


    if method == "POST" and path == "/suggestions":
        return suggestion_api(context)
    
    if method == "POST" and path == "/nearby_mosques":
        return nearby_mosques(context)
    
    return context.res.json({"error": "Route not found"}, 404)
    

