const axios = require("axios");

async function fetchDogs(limit, withApiKey) {
  const headers = withApiKey && process.env.DOG_API_KEY
    ? { "x-api-key": process.env.DOG_API_KEY }
    : undefined;

  const response = await axios.get("https://api.thedogapi.com/v1/images/search", {
    headers,
    params: { limit, has_breeds: 1 },
    timeout: 8000
  });

  return response.data;
}

exports.searchPets = async (filters, limit) => {
  if (filters.types?.length && !filters.types.map((value) => value.toLowerCase()).includes("dog")) {
    return [];
  }

  const apiLimit = Math.max(limit, 1);
  let dogs;
  try {
    dogs = await fetchDogs(apiLimit, true);
  } catch (error) {
    const status = error?.response?.status;
    if (process.env.DOG_API_KEY && (status === 401 || status === 403)) {
      dogs = await fetchDogs(apiLimit, false);
    } else {
      throw error;
    }
  }

  return dogs.map((dog) => ({
    id: `dogapi-${dog.id}`,
    type: "Dog",
    gender: "unknown",
    size: "medium",
    age: "adult",
    good_with_children: null,
    photos: dog.url ? [dog.url] : []
  }));
};
