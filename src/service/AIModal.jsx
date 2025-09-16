import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GOOGLE_GEMINI_AI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
});

const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 64,
    maxOutputTokens: 8192,
    responseMimeType: "application/json",
};

export const chatSession = model.startChat({
    generationConfig,
    history: [
        {
            role: "user",
            parts: [
                {
                    text: "Generate Travel Plan for Location: Hyderabad for 3 for Couple with a Cheap budget. Provide me a list of Hotels options including HotelName, Hotel address, Price, Hotel image URL, geo coordinates, rating, and descriptions. Also, suggest an itinerary including placeName, place details, place image URL, geo coordinates, ticket pricing, time to travel each location for 3 days with each day plan, and best time to visit. Please format the response in JSON."
                }
            ]
        },
        {
            role: "model",
            parts: [
                {
                    text: "```json\n{\n  \"hotels\": [\n    {\n      \"HotelName\": \"Sample Hotel\",\n      \"HotelAddress\": \"123 Sample Street, Hyderabad\",\n      \"Price\": \"$50 per night\",\n      \"HotelImageUrl\": \"https://example.com/hotel-image.jpg\",\n      \"GeoCoordinates\": {\"lat\": 17.385044, \"lng\": 78.486671},\n      \"Rating\": 4.2,\n      \"Description\": \"A comfortable hotel with basic amenities.\"\n    }\n    // Add more hotel objects here\n  ],\n  \"itinerary\": [\n    {\n      \"Day\": 1,\n      \"Places\": [\n        {\n          \"PlaceName\": \"Charminar\",\n          \"PlaceDetails\": \"Iconic monument and mosque in Hyderabad\",\n          \"PlaceImageUrl\": \"https://example.com/charminar.jpg\",\n          \"GeoCoordinates\": {\"lat\": 17.3616, \"lng\": 78.4747},\n          \"TicketPricing\": \"$10\",\n          \"TimeToTravel\": \"1 hour\",\n          \"BestTimeToVisit\": \"Morning\"\n        }\n        // Add more places for Day 1 here\n      ]\n    },\n    {\n      \"Day\": 2,\n      \"Places\": [\n        {\n          \"PlaceName\": \"Golconda Fort\",\n          \"PlaceDetails\": \"Historic fort located in Hyderabad\",\n          \"PlaceImageUrl\": \"https://example.com/golconda.jpg\",\n          \"GeoCoordinates\": {\"lat\": 17.3833, \"lng\": 78.4667},\n          \"TicketPricing\": \"$15\",\n          \"TimeToTravel\": \"1.5 hours\",\n          \"BestTimeToVisit\": \"Afternoon\"\n        }\n        // Add more places for Day 2 here\n      ]\n    },\n    {\n      \"Day\": 3,\n      \"Places\": [\n        {\n          \"PlaceName\": \"Hussain Sagar Lake\",\n          \"PlaceDetails\": \"A large lake with scenic views\",\n          \"PlaceImageUrl\": \"https://example.com/hussain-sagar.jpg\",\n          \"GeoCoordinates\": {\"lat\": 17.4231, \"lng\": 78.4735},\n          \"TicketPricing\": \"Free\",\n          \"TimeToTravel\": \"2 hours\",\n          \"BestTimeToVisit\": \"Evening\"\n        }\n        // Add more places for Day 3 here\n      ]\n    }\n  ]\n}"
                }
            ]
        }
    ],
});
