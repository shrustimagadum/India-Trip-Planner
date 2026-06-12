

// ================= GROQ ITINERARY =================
export const generateItinerary = async (tripData) => {
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
      },
      body: JSON.stringify({
       model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "user",
            content: `
Create a travel itinerary in STRICT JSON.

Format:
{
  "destination": "",
  "total_estimated_cost": "",
  "best_season": "",
  "local_transport": "",
  "food_specialties": [],
  "days": [
    {
      "day": 1,
      "places": [],
      "activities": [],
      "estimated_cost": "",
      "tips": []
    }
  ]
}

Destination: ${tripData.destination}
Days: ${tripData.duration}

ONLY RETURN JSON.
`
          }
        ]
      })
    });

    const data = await response.json();

    console.log("FULL GROQ RESPONSE:", data);

    // ❌ If API failed
    if (!data.choices) {
      throw new Error(data?.error?.message || "Groq API error");
    }

    const text = data.choices[0].message.content;

    // 🧹 Clean response
    const extractJSON = (text) => {
  try {
    console.log("AI RAW TEXT:", text);

    // Remove markdown blocks
    let cleaned = text.replace(/```json|```/g, "").trim();

    // Extract only JSON part
    const match = cleaned.match(/\{[\s\S]*\}/);

    if (!match) {
      throw new Error("No JSON found in response");
    }

    cleaned = match[0];

    // Remove trailing commas
    cleaned = cleaned
      .replace(/,\s*}/g, "}")
      .replace(/,\s*]/g, "]");

    return JSON.parse(cleaned);

  } catch (err) {
    console.error("FAILED TEXT:", text);
    throw new Error("AI returned invalid JSON");
  }
};

// ✅ use this
return extractJSON(text);
  } catch (error) {
    console.error("Itinerary Error:", error);
    throw { error: error.message || "Failed to generate itinerary" };
  }
};
// ================= WEATHER =================
// ⚠️ These will NOT work unless you build backend
export const getWeather = async (city) => {
  try {
    const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch weather");
    }

    const data = await response.json();

    return {
      city: data.name,
      country: data.sys.country,

      temperature: Math.round(data.main.temp),

      feels_like: Math.round(data.main.feels_like),

      humidity: data.main.humidity,

      pressure: data.main.pressure,

      wind_speed: data.wind.speed,

      weather: data.weather[0].main,

      description: data.weather[0].description,

      sunrise: data.sys.sunrise,

      sunset: data.sys.sunset,

      timezone: data.timezone,
    };

  } catch (err) {
    console.error(err);

    throw {
      error: "Unable to load weather data",
    };
  }
};
export const getCoordinates = async (city) => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}&limit=1`
    );
    if (!response.ok) {
      throw new Error("Geocoding failed");
    }
    const data = await response.json();
    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
        name: data[0].display_name.split(",")[0],
      };
    }
    throw new Error("City not found");
  } catch (error) {
    console.error("Geocoding Error:", error);
    // Return a default coordinate (e.g. Delhi) if error
    return {
      lat: 28.7041,
      lng: 77.1025,
      name: city || "Delhi",
    };
  }
};


// ================= SEARCH =================
export const searchPlaces = async (query) => {
  if (!query) return [];

  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=5`
  );

  return await res.json();
};

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_KEY;

export const fetchPlaceImage = async (placeName) => {
  try {
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${placeName} tourism&client_id=${ACCESS_KEY}&per_page=1`
    );

    const data = await res.json();

    // ✅ fallback if no result
    if (!data.results || data.results.length === 0) {
      return "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"; // default travel image
    }

    return data.results[0].urls.regular;
  } catch (err) {
    console.error(err);
    return "https://images.unsplash.com/photo-1507525428034-b723cf961d3e";
  }
};