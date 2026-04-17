const petService = require("../services/petService");
const externalPetService = require("../services/externalPetService");

function parseBoolean(value) {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    if (value.toLowerCase() === "true") return true;
    if (value.toLowerCase() === "false") return false;
  }
  return undefined;
}

function parseMultiSelect(value) {
  if (value === undefined || value === null) return [];
  if (Array.isArray(value)) {
    return value
      .flatMap((entry) => String(entry).split(","))
      .map((entry) => entry.trim())
      .filter(Boolean);
  }
  return String(value)
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function toPetResponse(pet, source, provider = null) {
  const response = {
    pet_id: String(pet.id),
    source,
    type: pet.type,
    gender: pet.gender,
    size: pet.size,
    age: pet.age,
    good_with_children: pet.good_with_children,
    Photos: pet.photos || []
  };
  if (provider) {
    response.external_provider = provider;
  }
  return response;
}

exports.createPet = async (req, res) => {
  try {
    const { type, gender, size, age, good_with_children } = req.body;
    if (!type || !gender || !size || !age) {
      return res.status(400).json({ error: "type, gender, size, and age are required" });
    }
    const photos = (req.files || []).map(f => `/uploads/${f.filename}`);
    const pet = await petService.create({
      type,
      gender,
      size,
      age,
      good_with_children: parseBoolean(good_with_children) ?? false,
      photos
    });
    res.status(201).json({ status: "success", pet_id: String(pet.id) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create pet" });
  }
};

exports.getPets = async (req, res) => {
  try {
    const { type, gender, size, age, good_with_children, limit } = req.query;
    const parsedLimit = Number.parseInt(limit, 10);
    if (!limit || Number.isNaN(parsedLimit) || parsedLimit <= 0) {
      return res.status(400).json({ error: "limit is required and must be a positive integer" });
    }

    const filters = {
      types: parseMultiSelect(type),
      genders: parseMultiSelect(gender),
      sizes: parseMultiSelect(size),
      ages: parseMultiSelect(age),
      good_with_children: parseBoolean(good_with_children),
      limit: parsedLimit
    };

    const localPets = await petService.search(filters);
    let results = localPets.map((pet) => toPetResponse(pet, "local"));

    if (results.length < parsedLimit) {
      try {
        const externalPets = await externalPetService.searchPets(filters, parsedLimit - results.length);
        results = results.concat(externalPets.map((pet) => toPetResponse(pet, "external", "thedogapi")));
      } catch (e) {
        console.warn("External dog API unavailable:", e.message);
      }
    }

    const pets = results.slice(0, parsedLimit);
    const localCount = pets.filter((pet) => pet.source === "local").length;
    const externalCount = pets.filter((pet) => pet.source === "external").length;

    res.json({
      status: "success",
      source_summary: {
        local_count: localCount,
        external_count: externalCount,
        external_provider: "thedogapi"
      },
      pets
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch pets" });
  }
};
