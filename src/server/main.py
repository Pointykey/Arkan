import os
import requests
import json

#from dotenv import load_dotenv
#load_dotenv()


def main(context):
    try:
        data = json.loads(context.req.body_raw or "{}")
        query = data.get("input", "mosques in Chandwara, Muzaffarpur, Bihar")
        api_key = os.getenv("PLACES_API_KEY")

        if not api_key:
            return context.res.text("Missing PLACES_API_KEY", 500)

        #url = f"https://maps.googleapis.com/maps/api/place/textsearch/json?query={query}&type=mosque&key={api_key}"
        url = f"https://maps.googleapis.com/maps/api/place/autocomplete/json?input={query}&types=establishment&key={api_key}&components=country:in"
        response = requests.get(url)
        result = response.predictions.json()

        return context.res.json(result)
    except Exception as e:
        return context.res.json({"error": str(e)}, 500)

