import React, { useEffect, useState } from "react";
import { createPet, getPetById, updatePet } from "../api/pet.api";
import { Pet } from "../types/Pet";

interface PetFormModalProps {
  show: boolean;
  onClose: () => void;
  onSaved: () => void;
  editId?: number | null;
}

const PetFormModal: React.FC<PetFormModalProps> = ({
  show,
  onClose,
  onSaved,
  editId,
}) => {
  const isEdit = Boolean(editId);

  const [pet, setPet] = useState<Partial<Pet>>({
    name: "",
    category: { name: "" },
    status: "available",
    photoUrls: [""],
    tags: [],
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit && editId) {
      setLoading(true);
      getPetById(editId)
        .then((data) => setPet(data))
        .finally(() => setLoading(false));
    } else {
      setPet({
        name: "",
        category: { name: "" },
        status: "available",
        photoUrls: [""],
        tags: [],
      });
    }
  }, [editId, isEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pet.name || !pet.category?.name) {
      alert("Nama dan kategori wajib diisi!");
      return;
    }

    try {
      setLoading(true);
      if (isEdit) await updatePet(pet as Pet);
      else await createPet(pet as Pet);
      onSaved();
      onClose();
    } catch {
      alert("Terjadi kesalahan saat menyimpan data.");
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <div
      className="modal fade show"
      style={{
        display: "block",
        backgroundColor: "rgba(0,0,0,0.35)",
        backdropFilter: "blur(2px)",
        position: "fixed",
        inset: 0,
        zIndex: 1050,
        overflowY: "auto",
      }}
      onClick={() => !loading && onClose()}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        style={{
          zIndex: 1060,
          pointerEvents: "auto",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content shadow-lg border-0">
          <div className="modal-header bg-light border-0">
            <h5 className="modal-title fw-semibold mb-0">
              {isEdit ? "Edit Hewan" : "Tambah Hewan"}
            </h5>
            <button
              type="button"
              className="btn-close"
              disabled={loading}
              onClick={onClose}
            ></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              {loading ? (
                <div className="text-center py-4">
                  <div
                    className="spinner-border text-warning"
                    role="status"
                  ></div>
                </div>
              ) : (
                <>
                  <div className="mb-3">
                    <label className="form-label">Nama Hewan</label>
                    <input
                      type="text"
                      className="form-control"
                      value={pet.name || ""}
                      onChange={(e) =>
                        setPet({ ...pet, name: e.target.value })
                      }
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Kategori</label>
                    <input
                      type="text"
                      className="form-control"
                      value={pet.category?.name || ""}
                      onChange={(e) =>
                        setPet({
                          ...pet,
                          category: { name: e.target.value },
                        })
                      }
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Status</label>
                    <select
                      className="form-select"
                      value={pet.status}
                      onChange={(e) =>
                        setPet({
                          ...pet,
                          status: e.target.value as Pet["status"],
                        })
                      }
                    >
                      <option value="available">Available</option>
                      <option value="pending">Pending</option>
                      <option value="sold">Sold</option>
                    </select>
                  </div>
                </>
              )}
            </div>

            <div className="modal-footer border-0">
              <button
                type="button"
                className="btn btn-light"
                disabled={loading}
                onClick={onClose}
              >
                Batal
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {isEdit ? "Simpan" : "Tambah"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PetFormModal;
