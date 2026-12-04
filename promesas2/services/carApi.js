const url = "https://car-data.p.rapidapi.com/cars/makes";
const url2 = "https://car-data.p.rapidapi.com/cars?limit=5&page=0";
const options = {
  method: "GET",
  headers: {
    "x-rapidapi-key": "20ccab9b93mshc687c34d494e118p100c79jsn56ebf5b155b6",
    "x-rapidapi-host": "car-data.p.rapidapi.com",
  },
};

export const fetchCarMakes = async () => {
  try {
    const response = await fetch(url, options);
    return response.json();
  } catch (error) {
    console.error(error);
  }
};

export const fetchCars = async (make) => {
  const response = await fetch(url2 + make, options);
  return response.json;
};
