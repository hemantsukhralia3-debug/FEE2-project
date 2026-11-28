import httpx
import re


async def get_weather(city: str) -> str:
    """Get the current live weather for a specified city or location using Open-Meteo.
    
    Args:
        city: The name of the city to get weather for (e.g., "London", "Tokyo", "Delhi")
    """
    async with httpx.AsyncClient(timeout=10.0) as http_client:
        try:
            # Step A: Geo-coding the location name to get latitude and longitude
            geo_url = "https://geocoding-api.open-meteo.com/v1/search"
            geo_params = {
                "name": city.strip(),
                "count": 1,
                "format": "json"
            }
            geo_res = await http_client.get(geo_url, params=geo_params)
            geo_res.raise_for_status()
            geo_data = geo_res.json()

            results = geo_data.get("results")
            if not results:
                return f"Could not find geographic coordinates for city: {city}"

            first_match = results[0]
            lat = first_match["latitude"]
            lon = first_match["longitude"]
            formatted_location = f"{first_match.get('name', city)}, {first_match.get('country', '')}"
            timezone = first_match.get("timezone", "auto")

            # Step B: Fetching weather forecast data using coordinates
            weather_url = "https://api.open-meteo.com/v1/forecast"
            weather_params = {
                "latitude": lat,
                "longitude": lon,
                "current": [
                    "temperature_2m",
                    "relative_humidity_2m",
                    "precipitation",
                    "wind_speed_10m",
                    "weather_code"
                ],
                "timezone": timezone
            }

            weather_res = await http_client.get(weather_url, params=weather_params)
            weather_res.raise_for_status()
            weather_data = weather_res.json()

            current = weather_data.get("current", {})
            units = weather_data.get("current_units", {})

            return f"""
            Location: {formatted_location}
            Temperature: {current.get('temperature_2m')} {units.get('temperature_2m', '°C')}
            Humidity: {current.get('relative_humidity_2m')} {units.get('relative_humidity_2m', '%')}
            Precipitation: {current.get('precipitation')} {units.get('precipitation', 'mm')}
            Wind Speed: {current.get('wind_speed_10m')} {units.get('wind_speed_10m', 'km/h')}
            """
        except httpx.HTTPStatusError as e:
            return f"Weather API error (Status {e.response.status_code})"
        except httpx.RequestError as e:
            return f"Network error connecting to weather service: {e}"


async def wiki_search(query: str) -> str:
    """Search Wikipedia for encyclopedic facts, definitions, historical figures, or general knowledge. 
    You can call this multiple times with different queries if you need to gather information from multiple subjects.
    
    Args:
        query: The specific topic, keyword, or entity to look up on Wikipedia (e.g., "FastAPI web framework", "Alan Turing")
    """
    async with httpx.AsyncClient(timeout=10.0) as http_client:
        try:
            search_url = "https://en.wikipedia.org/w/rest.php/v1/search/page"
            params = {"q": query.strip(), "limit": 3}
            
            # FIX: Use a compliant User-Agent format required by Wikimedia policy
            headers = {
                "User-Agent": "CollegeProjectAIChatbot/1.0 (https://github.com/hemantsukhralia3-debug/FEE2-project; hemantsukhralia3@gmail.com)"
            }

            res = await http_client.get(search_url, params=params, headers=headers)
            res.raise_for_status()
            data = res.json()

            pages = data.get("pages", [])
            if not pages:
                return f"No Wikipedia articles found for query: '{query}'."

            results_summary = []
            for page in pages:
                title = page.get("title")
                description = page.get("description", "")
                excerpt = page.get("excerpt", "")
                # Strip HTML tags returned in search snippets
                clean_excerpt = re.sub(r'<.*?>', '', excerpt) if excerpt else description
                results_summary.append(f"Title: {title}\nSummary: {clean_excerpt}\n")

            return "\n---\n".join(results_summary)

        except Exception as e:
            return f"Wikipedia search error for '{query}': {str(e)}"

