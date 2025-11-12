import React, { useEffect, useRef, useState } from "react";
import { getPets, deletePet } from "../api/pet.api";
import { Pet } from "../types/Pet";
import ConfirmModal from "../components/ConfirmModal";
import Toast from "../components/Toast";
import PetFormModal from "../components/PetFormModal";

const STATUS_OPTIONS = ["all", "available", "pending", "sold"] as const;

const PetListPage: React.FC = () => {
  const [pets, setPets] = useState<Pet[]>([]);
  const [filtered, setFiltered] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<typeof STATUS_OPTIONS[number]>("all");

  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success" as "success" | "error",
  });
  const toastTimer = useRef<number | null>(null);

  // Fetch pets
  const fetchPets = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPets();
      setPets(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err?.message ?? "Gagal memuat data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPets();
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    const q = query.trim().toLowerCase();
    const byStatus =
      status === "all" ? pets : pets.filter((p) => p.status === status);
    const byQuery = q
      ? byStatus.filter((p) => {
          const name = (p.name || "").toLowerCase();
          const cat = (p.category?.name || "").toLowerCase();
          return name.includes(q) || cat.includes(q) || String(p.id).includes(q);
        })
      : byStatus;
    setFiltered(byQuery);
  }, [pets, query, status]);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ show: true, message, type });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    // @ts-ignore
    toastTimer.current = window.setTimeout(
      () => setToast((t) => ({ ...t, show: false })),
      2500
    );
  };

  const handleDelete = async () => {
    if (selectedId == null) return;
    try {
      await deletePet(selectedId);
      setPets((prev) => prev.filter((p) => p.id !== selectedId));
      showToast("Pet berhasil dihapus", "success");
    } catch {
      showToast("Gagal menghapus pet", "error");
    } finally {
      setShowModal(false);
      setSelectedId(null);
    }
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="page-card text-center py-5">
          <div className="spinner-border text-warning" role="status"></div>
          <div className="mt-3 text-muted">Memuat data hewan...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4 mb-5">
      <div className="page-card p-3 p-md-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
          <h4 className="fw-semibold mb-2 mb-md-0">Daftar Hewan</h4>
          <div className="d-flex align-items-center" style={{ gap: 8 }}>
            <input
              className="form-control form-control-sm"
              placeholder="Cari nama, kategori, atau ID..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ width: 260 }}
              aria-label="Search pets"
            />
            <select
              className="form-select form-select-sm"
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              aria-label="Filter status"
              style={{ width: 160 }}
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s === "all"
                    ? "Semua status"
                    : s.charAt(0).toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>
            <button
              className="btn btn-sm btn-primary"
              onClick={() => {
                setEditId(null);
                setShowForm(true);
              }}
            >
              + Tambah Hewan
            </button>
          </div>
        </div>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <div className="table-responsive">
          <table className="table align-middle mb-0 table-hover">
            <thead className="table-light">
              <tr>
                <th style={{ width: 60 }}>#</th>
                <th style={{ width: 80 }}>Foto</th>
                <th>Nama</th>
                <th>Kategori</th>
                <th style={{ width: 140 }}>Status</th>
                <th style={{ width: 140 }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-4 text-muted">
                    Tidak ada data hewan.
                  </td>
                </tr>
              ) : (
                filtered.map((pet) => (
                  <tr key={pet.id}>
                    <td>{pet.id}</td>
                    <td>
                      <img
                        src={pet.photoUrls?.[0] || "/no-image.png"}
                        alt={pet.name || "No name"}
                        className="pet-thumb"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          if (target.dataset.fallback !== "true") {
                            target.src = "/no-image.png";
                            target.dataset.fallback = "true";
                          }
                        }}
                      />
                    </td>
                    <td>
                      <div
                        className="truncate fw-medium text-dark"
                        style={{ maxWidth: 240 }}
                      >
                        {pet.name || "-"}
                      </div>
                    </td>
                    <td>
                      <div className="truncate text-muted" style={{ maxWidth: 180 }}>
                        {pet.category?.name || "-"}
                      </div>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          pet.status === "available"
                            ? "bg-success"
                            : pet.status === "pending"
                            ? "bg-warning text-dark"
                            : "bg-secondary"
                        }`}
                      >
                        {pet.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary me-1"
                        onClick={() => {
                          setEditId(pet.id);
                          setShowForm(true);
                        }}
                      >
                        ✏️
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => {
                          setSelectedId(pet.id);
                          setShowModal(true);
                        }}
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        show={showModal}
        title="Konfirmasi"
        message="Apakah kamu yakin ingin menghapus hewan ini?"
        onConfirm={handleDelete}
        onCancel={() => {
          setShowModal(false);
          setSelectedId(null);
        }}
      />

      <PetFormModal
        show={showForm}
        editId={editId}
        onClose={() => setShowForm(false)}
        onSaved={fetchPets}
      />

      <Toast message={toast.message} show={toast.show} type={toast.type} />
    </div>
  );
};

export default PetListPage;
