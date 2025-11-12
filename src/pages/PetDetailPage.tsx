import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPetById } from "../api/pet.api";
import { Pet } from "../types/Pet";

function PetDetailPage() {
  const { id } = useParams();
  const [pet, setPet] = useState<Pet | null>(null);

  useEffect(() => {
    if (id) getPetById(Number(id)).then(setPet);
  }, [id]);

  if (!pet) return <p className="text-center mt-4">Memuat detail...</p>;

  return (
    <div className="container mt-4">
      <div className="card p-4">
        <h4 className="fw-semibold mb-3">{pet.name}</h4>
        <p>Kategori: {pet.category?.name}</p>
        <p>Status: {pet.status}</p>
        <p>Tag: {pet.tags.map((t) => t.name).join(", ") || "-"}</p>
        <Link to={`/edit/${pet.id}`} className="btn btn-outline-primary me-2">
          Edit
        </Link>
        <Link to="/" className="btn btn-secondary">
          Kembali
        </Link>
      </div>
    </div>
  );
}

export default PetDetailPage;
