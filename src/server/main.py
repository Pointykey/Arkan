import os
from dotenv import load_dotenv
import requests
import json

load_dotenv()

def main():
    query = "mosques in Chandwara, Muzaffarpur, Bihar"
    api_key = os.getenv("PLACES_API_KEY")

    url = f"https://maps.googleapis.com/maps/api/place/textsearch/json?query={query}&type=mosque&key={api_key}"
    response = requests.get(url)
    data = response.json()

    print(json.dumps(data, indent=2))

if __name__ == "__main__":
    main()
