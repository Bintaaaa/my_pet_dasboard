import axios from "axios";
import { Pet } from "../types/Pet";

const api = axios.create({
  baseURL: "https://petstore3.swagger.io/api/v3",
});

const DEFAULT_CATEGORY = {
  id: 1,
  name: "Dogs",
};

export const getPets = async (status: string = "available"): Promise<Pet[]> => {
  const response = await api.get(`/pet/findByStatus?status=${status}`);
  return response.data;
};

export const getPetById = async (id: number): Promise<Pet> => {
  try {
    const res = await api.get(`/pet/${id}`);
    return res.data;
  } catch (error: any) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      console.warn(`Pet dengan ID ${id} tidak ditemukan.`);
      return {
        id,
        name: "Tidak ditemukan",
        status: "unavailable",
        category: { name: "-" },
        photoUrls: [],
        tags: [],
      } as unknown as Pet;
    }
    throw error;
  }
};

export const createPet = async (pet: Pet): Promise<Pet> => {
  const payload: Pet = {
    ...pet,
    id: 1123,
    category: DEFAULT_CATEGORY,
    photoUrls: ["test"],
    tags: [
         {
      "id": 0,
      "name": "string"
    }
    ],
  };
  const response = await api.post("/pet", payload);
  return response.data;
};

export const updatePet = async (pet: Pet): Promise<Pet> => {
  const payload: Pet = {
    ...pet,
    id: pet.id ?? 1123, 
       category: DEFAULT_CATEGORY,
    photoUrls: ["test"],
    tags: [
         {
      "id": 0,
      "name": "string"
    }
    ],
  };

  try {
    const response = await api.put("/pet", payload);
    return response.data;
  } catch (error: any) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      console.warn(`Gagal update: Pet dengan ID ${payload.id} tidak ditemukan.`);
      throw error;
    }
    throw error;
  }
};


export const deletePet = async (id: number): Promise<void> => {
  await api.delete(`/pet/${id}`);
};
