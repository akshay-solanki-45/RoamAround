const { Batcher } = require("@geoapify/batch-geocoding");

// This helper turns a listing address into coordinates for the map.
// We use the same environment key as the app's map-related settings so
// the project can work without introducing a second config variable.
const getGeoapifyApiKey = () => process.env.GEOAPIFY_API_KEY || process.env.MAP_API_KEY;

// Geocode one address by combining the listing location and country.
// The function keeps the app resilient: if geocoding fails or no key exists,
// it simply returns null and the listing is still saved normally.
const geocodeListingAddress = async (listingData) => {
  const apiKey = getGeoapifyApiKey();

  if (!apiKey || !listingData) {
    return null;
  }

  const addressText = [listingData.location, listingData.country]
    .filter(Boolean)
    .join(", ");

  if (!addressText) {
    return null;
  }

  try {
    const batcher = new Batcher(apiKey);
    const job = batcher.geocode([{ text: addressText }], {
      geocodingParams: { lang: "en" },
    });

    const results = await job.getResults().then((result) => result.json());
    const firstResult = results[0];

    if (firstResult && Number.isFinite(firstResult.lon) && Number.isFinite(firstResult.lat)) {
      return {
        longitude: firstResult.lon,
        latitude: firstResult.lat,
      };
    }
  } catch (error) {
    console.error("Geocoding failed for listing address:", error);
  }

  return null;
};

module.exports = {
  geocodeListingAddress,
};
