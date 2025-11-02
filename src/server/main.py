# import os
# from dotenv import load_dotenv
# import requests
# import json

# load_dotenv()


# def main(context):
#     try:
#         data = json.loads(context.req.body_raw or "{}")
#         query = data.get("query", "mosques in Chandwara, Muzaffarpur, Bihar")
#         api_key = os.getenv("PLACES_API_KEY")

#         if not api_key:
#             return context.res.text("Missing PLACES_API_KEY", 500)

#         url = f"https://maps.googleapis.com/maps/api/place/textsearch/json?query={query}&type=mosque&key={api_key}"
#         response = requests.get(url)
#         result = response.json()

#         return context.res.json(result)
#     except Exception as e:
#         return context.res.json({"error": str(e)}, 500)


import os, sys
print("Working directory:", os.getcwd())
print("Files here:", os.listdir(os.getcwd()))
print("Sys.path:", sys.path)
