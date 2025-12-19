import "./bootstrap";
import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";

// ========== STYLES ==========
const styles = {
    // Container
    appContainer: {
        display: "flex",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    },

    // Sidebar
    sidebar: {
        width: "260px",
        background: "linear-gradient(180deg, #0f766e 0%, #0d5f57 100%)",
        padding: "2rem 0",
        boxShadow: "4px 0 20px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
    },
    sidebarHeader: {
        padding: "0 1.5rem",
        marginBottom: "2rem",
    },
    sidebarTitle: {
        color: "white",
        fontSize: "1.5rem",
        fontWeight: 800,
        marginBottom: "0.25rem",
    },
    sidebarSubtitle: {
        color: "rgba(255,255,255,0.7)",
        fontSize: "0.85rem",
    },
    navItem: (active) => ({
        padding: "0.9rem 1.5rem",
        color: active ? "white" : "rgba(255,255,255,0.7)",
        background: active ? "rgba(255,255,255,0.15)" : "transparent",
        borderLeft: active ? "4px solid white" : "4px solid transparent",
        cursor: "pointer",
        transition: "all 0.2s",
        fontSize: "0.95rem",
        fontWeight: active ? 600 : 500,
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
    }),
    logoutBtn: {
        marginTop: "auto",
        padding: "0.9rem 1.5rem",
        color: "rgba(255,255,255,0.9)",
        background: "rgba(239, 68, 68, 0.2)",
        border: "none",
        cursor: "pointer",
        fontSize: "0.95rem",
        fontWeight: 600,
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        transition: "all 0.2s",
    },

    // Main Content
    mainContent: {
        flex: 1,
        padding: "2rem",
        overflowY: "auto",
    },
    pageHeader: {
        background: "white",
        borderRadius: "16px",
        padding: "1.5rem 2rem",
        marginBottom: "2rem",
        boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
    },
    pageTitle: {
        fontSize: "1.8rem",
        fontWeight: 700,
        color: "#1f2937",
        marginBottom: "0.25rem",
    },
    pageSubtitle: {
        fontSize: "0.95rem",
        color: "#6b7280",
    },

    // Cards
    statsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "1.5rem",
        marginBottom: "2rem",
    },
    statCard: {
        background: "white",
        borderRadius: "16px",
        padding: "1.75rem",
        boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        cursor: "default",
        border: "1px solid rgba(0,0,0,0.05)",
    },
    statCardHover: {
        transform: "translateY(-4px)",
        boxShadow: "0 12px 28px rgba(0,0,0,0.12)",
    },
    statLabel: {
        fontSize: "0.85rem",
        color: "#6b7280",
        fontWeight: 500,
        marginBottom: "0.5rem",
        textTransform: "uppercase",
        letterSpacing: "0.5px",
    },
    statValue: {
        fontSize: "2.5rem",
        fontWeight: 800,
        lineHeight: 1.2,
    },

    // Content Card
    contentCard: {
        background: "white",
        borderRadius: "16px",
        padding: "2rem",
        boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
        marginBottom: "2rem",
    },

    // Button
    primaryBtn: {
        background: "linear-gradient(135deg, #0f766e 0%, #059669 100%)",
        color: "white",
        border: "none",
        padding: "0.75rem 1.5rem",
        borderRadius: "10px",
        cursor: "pointer",
        fontWeight: 600,
        fontSize: "0.95rem",
        boxShadow: "0 4px 12px rgba(15, 118, 110, 0.3)",
        transition: "all 0.2s",
    },
    secondaryBtn: {
        background: "#f3f4f6",
        color: "#374151",
        border: "1px solid #e5e7eb",
        padding: "0.75rem 1.5rem",
        borderRadius: "10px",
        cursor: "pointer",
        fontWeight: 600,
        fontSize: "0.95rem",
        transition: "all 0.2s",
    },
    dangerBtn: {
        background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
        color: "white",
        border: "none",
        padding: "0.5rem 1rem",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: 600,
        fontSize: "0.85rem",
        transition: "all 0.2s",
    },

    // Table
    table: {
        width: "100%",
        borderCollapse: "separate",
        borderSpacing: 0,
    },
    tableHeader: {
        background: "linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)",
        fontWeight: 600,
        fontSize: "0.85rem",
        color: "#374151",
        textTransform: "uppercase",
        letterSpacing: "0.5px",
    },
    tableCell: {
        padding: "1rem",
        borderBottom: "1px solid #f3f4f6",
        fontSize: "0.9rem",
        color: "#1f2937",
    },
    tableRow: {
        transition: "all 0.2s",
    },

    // Form
    formGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "1.25rem",
        marginBottom: "1.5rem",
    },
    formLabel: {
        display: "block",
        fontSize: "0.85rem",
        fontWeight: 600,
        color: "#374151",
        marginBottom: "0.5rem",
    },
    formInput: {
        width: "100%",
        padding: "0.75rem 1rem",
        border: "2px solid #e5e7eb",
        borderRadius: "10px",
        fontSize: "0.95rem",
        transition: "all 0.2s",
        outline: "none",
    },
};

// ========== LOGIN ADMIN ==========
function AdminLogin({ onLogin }) {
    const [form, setForm] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await fetch("/admin/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRF-TOKEN": document
                        .querySelector('meta[name="csrf-token"]')
                        .getAttribute("content"),
                },
                body: JSON.stringify(form),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Login gagal");
                setLoading(false);
                return;
            }

            sessionStorage.setItem("adminData", JSON.stringify(data.user));
            onLogin(data.user);
        } catch (err) {
            console.error(err);
            setError("Terjadi kesalahan saat login.");
            setLoading(false);
        }
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #0f172a 0%, #1e40af 100%)",
            }}
        >
            <div
                style={{
                    width: "100%",
                    maxWidth: "440px",
                    background: "white",
                    borderRadius: "24px",
                    padding: "3rem 2.5rem",
                    boxShadow: "0 25px 50px rgba(0, 0, 0, 0.25)",
                }}
            >
                <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                    <div
                        style={{
                            width: "96px",
                            height: "96px",
                            borderRadius: "24px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            margin: "0 auto 1.25rem",
                        }}
                    >
                        <img
                            src="/images/LogoPLNN.png"
                            alt="Logo PLN"
                            style={{
                                width: "72px",
                                height: "72px",
                                objectFit: "contain",
                                display: "block",
                            }}
                        />
                    </div>

                    <h1
                        style={{
                            fontSize: "2rem",
                            fontWeight: 800,
                            marginBottom: 8,
                            color: "#1f2937",
                            fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif",
                        }}
                    >
                        Admin PLN
                    </h1>
                    <p style={{ color: "#6b7280", fontSize: "0.95rem" }}>
                        Sistem Manajemen Antrian Digital
                    </p>
                </div>

                {error && (
                    <div
                        style={{
                            background: "#fee2e2",
                            color: "#b91c1c",
                            padding: "1rem",
                            borderRadius: "12px",
                            fontSize: "0.9rem",
                            marginBottom: "1.5rem",
                            border: "1px solid #fecaca",
                        }}
                    >
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: "1.25rem" }}>
                        <label style={styles.formLabel}>Email Admin</label>
                        <input
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            placeholder="admin@pln.test"
                            style={styles.formInput}
                            onFocus={(e) =>
                                (e.target.style.borderColor = "#0f766e")
                            }
                            onBlur={(e) =>
                                (e.target.style.borderColor = "#e5e7eb")
                            }
                        />
                    </div>

                    <div style={{ marginBottom: "2rem" }}>
                        <label style={styles.formLabel}>Password</label>
                        <input
                            name="password"
                            type="password"
                            value={form.password}
                            onChange={handleChange}
                            required
                            placeholder="••••••••"
                            style={styles.formInput}
                            onFocus={(e) =>
                                (e.target.style.borderColor = "#0f766e")
                            }
                            onBlur={(e) =>
                                (e.target.style.borderColor = "#e5e7eb")
                            }
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            ...styles.primaryBtn,
                            width: "100%",
                            padding: "1rem",
                            fontSize: "1rem",
                            opacity: loading ? 0.7 : 1,
                        }}
                        onMouseEnter={(e) =>
                            !loading &&
                            (e.target.style.transform = "translateY(-2px)")
                        }
                        onMouseLeave={(e) =>
                            (e.target.style.transform = "translateY(0)")
                        }
                    >
                        {loading ? "Memproses..." : "Masuk ke Dashboard"}
                    </button>
                </form>

                <p
                    style={{
                        marginTop: "1.5rem",
                        fontSize: "0.8rem",
                        color: "#9ca3af",
                        textAlign: "center",
                    }}
                >
                    Default: admin@pln.test / password123
                </p>
            </div>
        </div>
    );
}

// ========== DASHBOARD CONTENT ==========
function DashboardContent({ admin }) {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        code: "",
        name: "",
        loket: "1",
        estimated_duration: "",
        status: "active",
    });
    const [formError, setFormError] = useState("");
    const [formLoading, setFormLoading] = useState(false);

    const fetchServices = async () => {
        try {
            const response = await fetch("/admin/services");
            const data = await response.json();
            setServices(data.services || []);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchServices();
    }, []);

    const handleFormChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const resetForm = () => {
        setFormData({
            code: "",
            name: "",
            loket: "1",
            estimated_duration: "",
            status: "active",
        });
        setEditingId(null);
        setShowForm(false);
        setFormError("");
    };

    const handleEdit = (service) => {
        setFormData({
            code: service.code,
            name: service.name,
            loket: service.loket.toString(),
            estimated_duration: service.estimated_duration.toString(),
            status: service.status,
        });
        setEditingId(service.id);
        setShowForm(true);
        setFormError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormLoading(true);
        setFormError("");

        try {
            const url = editingId
                ? `/admin/services/${editingId}`
                : "/admin/services/store";
            const method = editingId ? "PUT" : "POST";

            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRF-TOKEN": document
                        .querySelector('meta[name="csrf-token"]')
                        .getAttribute("content"),
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                setFormError(data.message || "Gagal menyimpan layanan");
                setFormLoading(false);
                return;
            }

            resetForm();
            fetchServices();
            setFormLoading(false);
        } catch (err) {
            console.error(err);
            setFormError("Terjadi kesalahan");
            setFormLoading(false);
        }
    };

    const handleDelete = async (id, name) => {
        if (!confirm(`Yakin ingin menghapus layanan "${name}"?`)) return;

        try {
            const response = await fetch(`/admin/services/${id}`, {
                method: "DELETE",
                headers: {
                    "X-CSRF-TOKEN": document
                        .querySelector('meta[name="csrf-token"]')
                        .getAttribute("content"),
                },
            });

            if (response.ok) {
                fetchServices();
            } else {
                alert("Gagal menghapus layanan");
            }
        } catch (err) {
            console.error(err);
            alert("Terjadi kesalahan");
        }
    };

    return (
        <div>
            {/* Page Header */}
            <div style={styles.pageHeader}>
                <h1 style={styles.pageTitle}>Kelola Layanan</h1>
                <p style={styles.pageSubtitle}>
                    Manajemen data layanan antrian PLN
                </p>
            </div>

            {/* Stats Cards */}
            <div style={styles.statsGrid}>
                <div
                    style={styles.statCard}
                    onMouseEnter={(e) =>
                        Object.assign(
                            e.currentTarget.style,
                            styles.statCardHover
                        )
                    }
                    onMouseLeave={(e) =>
                        Object.assign(e.currentTarget.style, {
                            transform: "translateY(0)",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                        })
                    }
                >
                    <p style={styles.statLabel}>Total Layanan</p>
                    <p style={{ ...styles.statValue, color: "#0f766e" }}>
                        {services.length}
                    </p>
                </div>
                <div
                    style={styles.statCard}
                    onMouseEnter={(e) =>
                        Object.assign(
                            e.currentTarget.style,
                            styles.statCardHover
                        )
                    }
                    onMouseLeave={(e) =>
                        Object.assign(e.currentTarget.style, {
                            transform: "translateY(0)",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                        })
                    }
                >
                    <p style={styles.statLabel}>Layanan Aktif</p>
                    <p style={{ ...styles.statValue, color: "#22c55e" }}>
                        {services.filter((s) => s.status === "active").length}
                    </p>
                </div>
                <div
                    style={styles.statCard}
                    onMouseEnter={(e) =>
                        Object.assign(
                            e.currentTarget.style,
                            styles.statCardHover
                        )
                    }
                    onMouseLeave={(e) =>
                        Object.assign(e.currentTarget.style, {
                            transform: "translateY(0)",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                        })
                    }
                >
                    <p style={styles.statLabel}>Loket 1</p>
                    <p style={{ ...styles.statValue, color: "#3b82f6" }}>
                        {services.filter((s) => s.loket === 1).length}
                    </p>
                </div>
                <div
                    style={styles.statCard}
                    onMouseEnter={(e) =>
                        Object.assign(
                            e.currentTarget.style,
                            styles.statCardHover
                        )
                    }
                    onMouseLeave={(e) =>
                        Object.assign(e.currentTarget.style, {
                            transform: "translateY(0)",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                        })
                    }
                >
                    <p style={styles.statLabel}>Loket 2</p>
                    <p style={{ ...styles.statValue, color: "#f59e0b" }}>
                        {services.filter((s) => s.loket === 2).length}
                    </p>
                </div>
            </div>

            {/* Main Content Card */}
            <div style={styles.contentCard}>
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "2rem",
                    }}
                >
                    <h2
                        style={{
                            fontSize: "1.4rem",
                            fontWeight: 700,
                            color: "#1f2937",
                        }}
                    >
                        Daftar Layanan
                    </h2>
                    <button
                        onClick={() => {
                            if (showForm && !editingId) {
                                resetForm();
                            } else {
                                resetForm();
                                setShowForm(true);
                            }
                        }}
                        style={
                            showForm && !editingId
                                ? styles.secondaryBtn
                                : styles.primaryBtn
                        }
                        onMouseEnter={(e) =>
                            (e.target.style.transform = "translateY(-2px)")
                        }
                        onMouseLeave={(e) =>
                            (e.target.style.transform = "translateY(0)")
                        }
                    >
                        {showForm && !editingId
                            ? "✕ Tutup Form"
                            : "+ Tambah Layanan"}
                    </button>
                </div>

                {/* Form */}
                {showForm && (
                    <div
                        style={{
                            background:
                                "linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)",
                            padding: "2rem",
                            borderRadius: "16px",
                            marginBottom: "2rem",
                            border: "2px dashed #d1d5db",
                        }}
                    >
                        <h3
                            style={{
                                fontSize: "1.2rem",
                                fontWeight: 700,
                                marginBottom: "1.5rem",
                                color: "#1f2937",
                            }}
                        >
                            {editingId
                                ? "✏️ Edit Layanan"
                                : "➕ Tambah Layanan Baru"}
                        </h3>

                        {formError && (
                            <div
                                style={{
                                    background: "#fee2e2",
                                    color: "#b91c1c",
                                    padding: "1rem",
                                    borderRadius: "12px",
                                    marginBottom: "1.5rem",
                                    fontSize: "0.9rem",
                                    border: "1px solid #fecaca",
                                }}
                            >
                                {formError}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div style={styles.formGrid}>
                                <div>
                                    <label style={styles.formLabel}>
                                        Kode Layanan
                                    </label>
                                    <input
                                        type="text"
                                        name="code"
                                        value={formData.code}
                                        onChange={handleFormChange}
                                        placeholder="L1-XXX"
                                        required
                                        style={styles.formInput}
                                        onFocus={(e) =>
                                            (e.target.style.borderColor =
                                                "#0f766e")
                                        }
                                        onBlur={(e) =>
                                            (e.target.style.borderColor =
                                                "#e5e7eb")
                                        }
                                    />
                                </div>

                                <div>
                                    <label style={styles.formLabel}>
                                        Nama Layanan
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleFormChange}
                                        placeholder="Nama layanan"
                                        required
                                        style={styles.formInput}
                                        onFocus={(e) =>
                                            (e.target.style.borderColor =
                                                "#0f766e")
                                        }
                                        onBlur={(e) =>
                                            (e.target.style.borderColor =
                                                "#e5e7eb")
                                        }
                                    />
                                </div>

                                <div>
                                    <label style={styles.formLabel}>
                                        Loket
                                    </label>
                                    <select
                                        name="loket"
                                        value={formData.loket}
                                        onChange={handleFormChange}
                                        required
                                        style={styles.formInput}
                                        onFocus={(e) =>
                                            (e.target.style.borderColor =
                                                "#0f766e")
                                        }
                                        onBlur={(e) =>
                                            (e.target.style.borderColor =
                                                "#e5e7eb")
                                        }
                                    >
                                        <option value="1">Loket 1</option>
                                        <option value="2">Loket 2</option>
                                    </select>
                                </div>

                                <div>
                                    <label style={styles.formLabel}>
                                        Estimasi (menit)
                                    </label>
                                    <input
                                        type="number"
                                        name="estimated_duration"
                                        value={formData.estimated_duration}
                                        onChange={handleFormChange}
                                        placeholder="10"
                                        required
                                        min="1"
                                        style={styles.formInput}
                                        onFocus={(e) =>
                                            (e.target.style.borderColor =
                                                "#0f766e")
                                        }
                                        onBlur={(e) =>
                                            (e.target.style.borderColor =
                                                "#e5e7eb")
                                        }
                                    />
                                </div>

                                <div style={{ gridColumn: "1 / -1" }}>
                                    <label style={styles.formLabel}>
                                        Status
                                    </label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleFormChange}
                                        required
                                        style={styles.formInput}
                                        onFocus={(e) =>
                                            (e.target.style.borderColor =
                                                "#0f766e")
                                        }
                                        onBlur={(e) =>
                                            (e.target.style.borderColor =
                                                "#e5e7eb")
                                        }
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">
                                            Inactive
                                        </option>
                                    </select>
                                </div>
                            </div>

                            <div
                                style={{
                                    display: "flex",
                                    gap: "1rem",
                                    marginTop: "1.5rem",
                                }}
                            >
                                <button
                                    type="submit"
                                    disabled={formLoading}
                                    style={{
                                        ...styles.primaryBtn,
                                        opacity: formLoading ? 0.7 : 1,
                                    }}
                                    onMouseEnter={(e) =>
                                        !formLoading &&
                                        (e.target.style.transform =
                                            "translateY(-2px)")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.target.style.transform =
                                            "translateY(0)")
                                    }
                                >
                                    {formLoading
                                        ? "⏳ Menyimpan..."
                                        : editingId
                                        ? "💾 Update Layanan"
                                        : "💾 Simpan Layanan"}
                                </button>

                                {editingId && (
                                    <button
                                        type="button"
                                        onClick={resetForm}
                                        style={styles.secondaryBtn}
                                        onMouseEnter={(e) =>
                                            (e.target.style.transform =
                                                "translateY(-2px)")
                                        }
                                        onMouseLeave={(e) =>
                                            (e.target.style.transform =
                                                "translateY(0)")
                                        }
                                    >
                                        ✕ Batal
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                )}

                {/* Table */}
                {loading ? (
                    <div
                        style={{
                            textAlign: "center",
                            padding: "3rem",
                            color: "#6b7280",
                        }}
                    >
                        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>
                            ⏳
                        </div>
                        <p>Memuat data...</p>
                    </div>
                ) : (
                    <div style={{ overflowX: "auto" }}>
                        <table style={styles.table}>
                            <thead>
                                <tr style={styles.tableHeader}>
                                    <th
                                        style={{
                                            ...styles.tableCell,
                                            borderTopLeftRadius: "12px",
                                        }}
                                    >
                                        Kode
                                    </th>
                                    <th style={styles.tableCell}>
                                        Nama Layanan
                                    </th>
                                    <th style={styles.tableCell}>Loket</th>
                                    <th style={styles.tableCell}>Estimasi</th>
                                    <th style={styles.tableCell}>Status</th>
                                    <th
                                        style={{
                                            ...styles.tableCell,
                                            borderTopRightRadius: "12px",
                                        }}
                                    >
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {services.map((service, idx) => (
                                    <tr
                                        key={service.id}
                                        style={{
                                            ...styles.tableRow,
                                            background:
                                                idx % 2 === 0
                                                    ? "white"
                                                    : "#fafafa",
                                        }}
                                        onMouseEnter={(e) =>
                                            (e.currentTarget.style.background =
                                                "#f0fdf4")
                                        }
                                        onMouseLeave={(e) =>
                                            (e.currentTarget.style.background =
                                                idx % 2 === 0
                                                    ? "white"
                                                    : "#fafafa")
                                        }
                                    >
                                        <td
                                            style={{
                                                ...styles.tableCell,
                                                fontWeight: 600,
                                                color: "#0f766e",
                                            }}
                                        >
                                            {service.code}
                                        </td>
                                        <td style={styles.tableCell}>
                                            {service.name}
                                        </td>
                                        <td style={styles.tableCell}>
                                            <span
                                                style={{
                                                    background:
                                                        service.loket === 1
                                                            ? "#dbeafe"
                                                            : "#fef3c7",
                                                    color:
                                                        service.loket === 1
                                                            ? "#1e40af"
                                                            : "#b45309",
                                                    padding: "0.25rem 0.75rem",
                                                    borderRadius: "6px",
                                                    fontSize: "0.85rem",
                                                    fontWeight: 600,
                                                }}
                                            >
                                                Loket {service.loket}
                                            </span>
                                        </td>
                                        <td style={styles.tableCell}>
                                            {service.estimated_duration} menit
                                        </td>
                                        <td style={styles.tableCell}>
                                            <span
                                                style={{
                                                    background:
                                                        service.status ===
                                                        "active"
                                                            ? "#d1fae5"
                                                            : "#fee2e2",
                                                    color:
                                                        service.status ===
                                                        "active"
                                                            ? "#065f46"
                                                            : "#991b1b",
                                                    padding: "0.25rem 0.75rem",
                                                    borderRadius: "6px",
                                                    fontSize: "0.85rem",
                                                    fontWeight: 600,
                                                }}
                                            >
                                                {service.status === "active"
                                                    ? "✓ Active"
                                                    : "✕ Inactive"}
                                            </span>
                                        </td>
                                        <td style={styles.tableCell}>
                                            <div
                                                style={{
                                                    display: "flex",
                                                    gap: "0.5rem",
                                                }}
                                            >
                                                <button
                                                    onClick={() =>
                                                        handleEdit(service)
                                                    }
                                                    style={{
                                                        background: "#3b82f6",
                                                        color: "white",
                                                        border: "none",
                                                        padding: "0.5rem 1rem",
                                                        borderRadius: "8px",
                                                        cursor: "pointer",
                                                        fontSize: "0.85rem",
                                                        fontWeight: 600,
                                                        transition: "all 0.2s",
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.target.style.background =
                                                            "#2563eb";
                                                        e.target.style.transform =
                                                            "translateY(-2px)";
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.target.style.background =
                                                            "#3b82f6";
                                                        e.target.style.transform =
                                                            "translateY(0)";
                                                    }}
                                                >
                                                    ✏️ Edit
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        handleDelete(
                                                            service.id,
                                                            service.name
                                                        )
                                                    }
                                                    style={styles.dangerBtn}
                                                    onMouseEnter={(e) => {
                                                        e.target.style.background =
                                                            "linear-gradient(135deg, #b91c1c 0%, #991b1b 100%)";
                                                        e.target.style.transform =
                                                            "translateY(-2px)";
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.target.style.background =
                                                            "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)";
                                                        e.target.style.transform =
                                                            "translateY(0)";
                                                    }}
                                                >
                                                    🗑️ Hapus
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

// ========== REPORT PELAYANAN ==========
function ReportPage({ admin }) {
    const today = new Date().toISOString().split("T")[0];
    const [filterType, setFilterType] = useState("today");
    const [startDate, setStartDate] = useState(today);
    const [endDate, setEndDate] = useState(today);
    const [reportData, setReportData] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchReport = async () => {
        setLoading(true);
        try {
            const response = await fetch(
                `/admin/report?start_date=${startDate}&end_date=${endDate}`
            );
            const data = await response.json();
            setReportData(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReport();
    }, [startDate, endDate]);

    const handleFilterChange = (type) => {
        setFilterType(type);
        const now = new Date();

        if (type === "today") {
            setStartDate(today);
            setEndDate(today);
        } else if (type === "week") {
            const weekAgo = new Date(now);
            weekAgo.setDate(now.getDate() - 7);
            setStartDate(weekAgo.toISOString().split("T")[0]);
            setEndDate(today);
        } else if (type === "month") {
            const monthAgo = new Date(now);
            monthAgo.setMonth(now.getMonth() - 1);
            setStartDate(monthAgo.toISOString().split("T")[0]);
            setEndDate(today);
        }
    };

    const handleExport = () => {
        window.open(
            `/admin/report/export?start_date=${startDate}&end_date=${endDate}`,
            "_blank"
        );
    };

    if (loading) {
        return (
            <div style={{ textAlign: "center", padding: "4rem" }}>
                <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>📊</div>
                <p style={{ color: "#6b7280", fontSize: "1.1rem" }}>
                    Memuat laporan...
                </p>
            </div>
        );
    }

    return (
        <div>
            {/* Page Header */}
            <div style={styles.pageHeader}>
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <div>
                        <h1 style={styles.pageTitle}>Laporan Pelayanan</h1>
                        <p style={styles.pageSubtitle}>
                            Analisis dan statistik layanan antrian
                        </p>
                    </div>
                    <button
                        onClick={handleExport}
                        style={{
                            background:
                                "linear-gradient(135deg, #059669 0%, #047857 100%)",
                            color: "white",
                            border: "none",
                            padding: "0.75rem 1.5rem",
                            borderRadius: "10px",
                            cursor: "pointer",
                            fontWeight: 600,
                            fontSize: "0.95rem",
                            boxShadow: "0 4px 12px rgba(5, 150, 105, 0.3)",
                            transition: "all 0.2s",
                        }}
                        onMouseEnter={(e) =>
                            (e.target.style.transform = "translateY(-2px)")
                        }
                        onMouseLeave={(e) =>
                            (e.target.style.transform = "translateY(0)")
                        }
                    >
                        📥 Export CSV
                    </button>
                </div>
            </div>

            {/* Filter Section */}
            <div style={styles.contentCard}>
                <h2
                    style={{
                        fontSize: "1.3rem",
                        fontWeight: 700,
                        marginBottom: "1.5rem",
                        color: "#1f2937",
                    }}
                >
                    🔍 Filter Periode
                </h2>

                <div
                    style={{
                        display: "flex",
                        gap: "0.75rem",
                        marginBottom: "1.5rem",
                        flexWrap: "wrap",
                    }}
                >
                    {[
                        { type: "today", label: "📅 Hari Ini" },
                        { type: "week", label: "📆 7 Hari" },
                        { type: "month", label: "🗓️ 30 Hari" },
                        { type: "custom", label: "⚙️ Custom" },
                    ].map((filter) => (
                        <button
                            key={filter.type}
                            onClick={() => handleFilterChange(filter.type)}
                            style={{
                                padding: "0.75rem 1.5rem",
                                border: "2px solid",
                                borderColor:
                                    filterType === filter.type
                                        ? "#0f766e"
                                        : "#e5e7eb",
                                borderRadius: "10px",
                                background:
                                    filterType === filter.type
                                        ? "linear-gradient(135deg, #0f766e 0%, #059669 100%)"
                                        : "white",
                                color:
                                    filterType === filter.type
                                        ? "white"
                                        : "#374151",
                                cursor: "pointer",
                                fontSize: "0.9rem",
                                fontWeight: 600,
                                transition: "all 0.2s",
                            }}
                            onMouseEnter={(e) => {
                                if (filterType !== filter.type) {
                                    e.target.style.borderColor = "#0f766e";
                                    e.target.style.transform =
                                        "translateY(-2px)";
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (filterType !== filter.type) {
                                    e.target.style.borderColor = "#e5e7eb";
                                    e.target.style.transform = "translateY(0)";
                                }
                            }}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {filterType === "custom" && (
                    <div
                        style={{
                            ...styles.formGrid,
                            marginTop: "1.5rem",
                            padding: "1.5rem",
                            background: "#f9fafb",
                            borderRadius: "12px",
                        }}
                    >
                        <div>
                            <label style={styles.formLabel}>
                                Tanggal Mulai
                            </label>
                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                style={styles.formInput}
                                onFocus={(e) =>
                                    (e.target.style.borderColor = "#0f766e")
                                }
                                onBlur={(e) =>
                                    (e.target.style.borderColor = "#e5e7eb")
                                }
                            />
                        </div>
                        <div>
                            <label style={styles.formLabel}>
                                Tanggal Akhir
                            </label>
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                style={styles.formInput}
                                onFocus={(e) =>
                                    (e.target.style.borderColor = "#0f766e")
                                }
                                onBlur={(e) =>
                                    (e.target.style.borderColor = "#e5e7eb")
                                }
                            />
                        </div>
                    </div>
                )}

                <div
                    style={{
                        marginTop: "1rem",
                        padding: "1rem",
                        background:
                            "linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)",
                        borderRadius: "10px",
                        border: "1px solid #a7f3d0",
                    }}
                >
                    <p
                        style={{
                            fontSize: "0.9rem",
                            color: "#065f46",
                            fontWeight: 600,
                        }}
                    >
                        📊 Periode:{" "}
                        <span style={{ color: "#0f766e" }}>{startDate}</span>{" "}
                        s/d <span style={{ color: "#0f766e" }}>{endDate}</span>
                    </p>
                </div>
            </div>

            {/* Statistics Cards */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "1.5rem",
                    marginBottom: "2rem",
                }}
            >
                <div
                    style={{
                        ...styles.statCard,
                        background:
                            "linear-gradient(135deg, #0f766e 0%, #059669 100%)",
                        color: "white",
                    }}
                    onMouseEnter={(e) =>
                        (e.currentTarget.style.transform = "translateY(-6px)")
                    }
                    onMouseLeave={(e) =>
                        (e.currentTarget.style.transform = "translateY(0)")
                    }
                >
                    <p
                        style={{
                            ...styles.statLabel,
                            color: "rgba(255,255,255,0.9)",
                        }}
                    >
                        Total Antrian
                    </p>
                    <p
                        style={{
                            ...styles.statValue,
                            color: "white",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                        }}
                    >
                        <span style={{ fontSize: "2rem" }}>🎫</span>
                        {reportData?.total_queues || 0}
                    </p>
                </div>

                <div
                    style={styles.statCard}
                    onMouseEnter={(e) =>
                        Object.assign(
                            e.currentTarget.style,
                            styles.statCardHover
                        )
                    }
                    onMouseLeave={(e) =>
                        Object.assign(e.currentTarget.style, {
                            transform: "translateY(0)",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                        })
                    }
                >
                    <p style={styles.statLabel}>Waktu Tunggu Rata-rata</p>
                    <p
                        style={{
                            ...styles.statValue,
                            color: "#3b82f6",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                        }}
                    >
                        <span style={{ fontSize: "2rem" }}>⏱️</span>
                        {reportData?.avg_wait_time || 0}
                        <span style={{ fontSize: "1rem", color: "#6b7280" }}>
                            mnt
                        </span>
                    </p>
                </div>

                <div
                    style={styles.statCard}
                    onMouseEnter={(e) =>
                        Object.assign(
                            e.currentTarget.style,
                            styles.statCardHover
                        )
                    }
                    onMouseLeave={(e) =>
                        Object.assign(e.currentTarget.style, {
                            transform: "translateY(0)",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                        })
                    }
                >
                    <p style={styles.statLabel}>Rating Rata-rata</p>
                    <p
                        style={{
                            ...styles.statValue,
                            color: "#f59e0b",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                        }}
                    >
                        {reportData?.avg_rating || 0}
                        <span style={{ fontSize: "2rem" }}>⭐</span>
                    </p>
                    <p
                        style={{
                            fontSize: "0.8rem",
                            color: "#9ca3af",
                            marginTop: "0.5rem",
                        }}
                    >
                        dari {reportData?.total_ratings || 0} rating
                    </p>
                </div>

                <div
                    style={styles.statCard}
                    onMouseEnter={(e) =>
                        Object.assign(
                            e.currentTarget.style,
                            styles.statCardHover
                        )
                    }
                    onMouseLeave={(e) =>
                        Object.assign(e.currentTarget.style, {
                            transform: "translateY(0)",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                        })
                    }
                >
                    <p style={styles.statLabel}>Selesai</p>
                    <p
                        style={{
                            ...styles.statValue,
                            color: "#22c55e",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                        }}
                    >
                        <span style={{ fontSize: "2rem" }}>✅</span>
                        {reportData?.queues_by_status?.find(
                            (q) => q.status === "completed"
                        )?.total || 0}
                    </p>
                </div>

                <div
                    style={styles.statCard}
                    onMouseEnter={(e) =>
                        Object.assign(
                            e.currentTarget.style,
                            styles.statCardHover
                        )
                    }
                    onMouseLeave={(e) =>
                        Object.assign(e.currentTarget.style, {
                            transform: "translateY(0)",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                        })
                    }
                >
                    <p style={styles.statLabel}>Dibatalkan</p>
                    <p
                        style={{
                            ...styles.statValue,
                            color: "#ef4444",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                        }}
                    >
                        <span style={{ fontSize: "2rem" }}>❌</span>
                        {reportData?.queues_by_status?.find(
                            (q) => q.status === "cancelled"
                        )?.total || 0}
                    </p>
                </div>

                <div
                    style={styles.statCard}
                    onMouseEnter={(e) =>
                        Object.assign(
                            e.currentTarget.style,
                            styles.statCardHover
                        )
                    }
                    onMouseLeave={(e) =>
                        Object.assign(e.currentTarget.style, {
                            transform: "translateY(0)",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                        })
                    }
                >
                    <p style={styles.statLabel}>Waktu Layanan Rata-rata</p>
                    <p
                        style={{
                            ...styles.statValue,
                            color: "#8b5cf6",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                        }}
                    >
                        <span style={{ fontSize: "2rem" }}>⚙️</span>
                        {reportData?.avg_service_time || 0}
                        <span style={{ fontSize: "1rem", color: "#6b7280" }}>
                            mnt
                        </span>
                    </p>
                </div>
            </div>

            {/* Reviews Table */}
            {reportData?.reviews && reportData.reviews.length > 0 && (
                <div style={styles.contentCard}>
                    <h2
                        style={{
                            fontSize: "1.3rem",
                            fontWeight: 700,
                            marginBottom: "1.5rem",
                            color: "#1f2937",
                        }}
                    >
                        💬 Ulasan & Rating Pelanggan
                    </h2>
                    <div style={{ overflowX: "auto" }}>
                        <table style={styles.table}>
                            <thead>
                                <tr style={styles.tableHeader}>
                                    <th
                                        style={{
                                            ...styles.tableCell,
                                            borderTopLeftRadius: "12px",
                                        }}
                                    >
                                        No Antrian
                                    </th>
                                    <th style={styles.tableCell}>
                                        Nama Customer
                                    </th>
                                    <th style={styles.tableCell}>Layanan</th>
                                    <th style={styles.tableCell}>Rating</th>
                                    <th style={styles.tableCell}>Loket</th>
                                    <th style={styles.tableCell}>Loket</th>
                                    <th style={styles.tableCell}>Ulasan</th>
                                    <th
                                        style={{
                                            ...styles.tableCell,
                                            borderTopRightRadius: "12px",
                                        }}
                                    >
                                        Waktu
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {reportData.reviews.map((review, idx) => (
                                    <tr
                                        key={idx}
                                        style={{
                                            ...styles.tableRow,
                                            background:
                                                idx % 2 === 0
                                                    ? "white"
                                                    : "#fafafa",
                                        }}
                                        onMouseEnter={(e) =>
                                            (e.currentTarget.style.background =
                                                "#fffbeb")
                                        }
                                        onMouseLeave={(e) =>
                                            (e.currentTarget.style.background =
                                                idx % 2 === 0
                                                    ? "white"
                                                    : "#fafafa")
                                        }
                                    >
                                        <td
                                            style={{
                                                ...styles.tableCell,
                                                fontWeight: 600,
                                            }}
                                        >
                                            {review.queue_number}
                                        </td>

                                        <td style={styles.tableCell}>
                                            {review.customer_name}
                                        </td>
                                        <td style={styles.tableCell}>
                                            {review.service_name}
                                        </td>
                                        <td style={styles.tableCell}>
                                            <span
                                                style={{
                                                    background:
                                                        review.loket ===
                                                        "Loket 1"
                                                            ? "#dbeafe"
                                                            : "#fef3c7",
                                                    color:
                                                        review.loket ===
                                                        "Loket 1"
                                                            ? "#1e40af"
                                                            : "#b45309",
                                                    padding: "0.3rem 0.6rem",
                                                    borderRadius: "6px",
                                                    fontSize: "0.8rem",
                                                    fontWeight: 600,
                                                }}
                                            >
                                                {review.loket}
                                            </span>
                                        </td>
                                        <td style={styles.tableCell}>
                                            <span
                                                style={{
                                                    background: "#fef3c7",
                                                    color: "#b45309",
                                                    padding: "0.4rem 0.8rem",
                                                    borderRadius: "8px",
                                                    fontWeight: 700,
                                                    fontSize: "0.9rem",
                                                }}
                                            >
                                                {review.rating} ⭐
                                            </span>
                                        </td>
                                        <td
                                            style={{
                                                ...styles.tableCell,
                                                maxWidth: "300px",
                                            }}
                                        >
                                            {review.review}
                                        </td>
                                        <td
                                            style={{
                                                ...styles.tableCell,
                                                fontSize: "0.85rem",
                                                color: "#6b7280",
                                            }}
                                        >
                                            {review.created_at}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Service Stats */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "2rem",
                }}
            >
                <div style={styles.contentCard}>
                    <h2
                        style={{
                            fontSize: "1.3rem",
                            fontWeight: 700,
                            marginBottom: "1.5rem",
                            color: "#1f2937",
                        }}
                    >
                        📋 Antrian per Layanan
                    </h2>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.tableHeader}>
                                <th
                                    style={{
                                        ...styles.tableCell,
                                        borderTopLeftRadius: "12px",
                                    }}
                                >
                                    Kode
                                </th>
                                <th style={styles.tableCell}>Layanan</th>
                                <th
                                    style={{
                                        ...styles.tableCell,
                                        borderTopRightRadius: "12px",
                                    }}
                                >
                                    Total
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {reportData?.queues_by_service?.map((item, idx) => (
                                <tr
                                    key={idx}
                                    style={{
                                        ...styles.tableRow,
                                        background:
                                            idx % 2 === 0 ? "white" : "#fafafa",
                                    }}
                                    onMouseEnter={(e) =>
                                        (e.currentTarget.style.background =
                                            "#f0fdf4")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.currentTarget.style.background =
                                            idx % 2 === 0 ? "white" : "#fafafa")
                                    }
                                >
                                    <td
                                        style={{
                                            ...styles.tableCell,
                                            fontWeight: 600,
                                            color: "#0f766e",
                                        }}
                                    >
                                        {item.code}
                                    </td>
                                    <td style={styles.tableCell}>
                                        {item.name}
                                    </td>
                                    <td
                                        style={{
                                            ...styles.tableCell,
                                            fontWeight: 700,
                                            fontSize: "1.1rem",
                                        }}
                                    >
                                        {item.total}
                                    </td>
                                </tr>
                            ))}
                            {(!reportData?.queues_by_service ||
                                reportData.queues_by_service.length === 0) && (
                                <tr>
                                    <td
                                        colSpan="3"
                                        style={{
                                            ...styles.tableCell,
                                            textAlign: "center",
                                            color: "#9ca3af",
                                            padding: "2rem",
                                        }}
                                    >
                                        <div
                                            style={{
                                                fontSize: "3rem",
                                                marginBottom: "0.5rem",
                                            }}
                                        >
                                            📭
                                        </div>
                                        Tidak ada data
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div style={styles.contentCard}>
                    <h2
                        style={{
                            fontSize: "1.3rem",
                            fontWeight: 700,
                            marginBottom: "1.5rem",
                            color: "#1f2937",
                        }}
                    >
                        🏢 Antrian per Loket
                    </h2>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.tableHeader}>
                                <th
                                    style={{
                                        ...styles.tableCell,
                                        borderTopLeftRadius: "12px",
                                    }}
                                >
                                    Loket
                                </th>
                                <th
                                    style={{
                                        ...styles.tableCell,
                                        borderTopRightRadius: "12px",
                                    }}
                                >
                                    Total
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {reportData?.queues_by_loket?.map((item, idx) => (
                                <tr
                                    key={idx}
                                    style={{
                                        ...styles.tableRow,
                                        background:
                                            idx % 2 === 0 ? "white" : "#fafafa",
                                    }}
                                    onMouseEnter={(e) =>
                                        (e.currentTarget.style.background =
                                            "#dbeafe")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.currentTarget.style.background =
                                            idx % 2 === 0 ? "white" : "#fafafa")
                                    }
                                >
                                    <td style={styles.tableCell}>
                                        <span
                                            style={{
                                                background:
                                                    item.loket === 1
                                                        ? "#dbeafe"
                                                        : "#fef3c7",
                                                color:
                                                    item.loket === 1
                                                        ? "#1e40af"
                                                        : "#b45309",
                                                padding: "0.4rem 1rem",
                                                borderRadius: "8px",
                                                fontWeight: 700,
                                            }}
                                        >
                                            Loket {item.loket}
                                        </span>
                                    </td>
                                    <td
                                        style={{
                                            ...styles.tableCell,
                                            fontWeight: 700,
                                            fontSize: "1.1rem",
                                        }}
                                    >
                                        {item.total}
                                    </td>
                                </tr>
                            ))}
                            {(!reportData?.queues_by_loket ||
                                reportData.queues_by_loket.length === 0) && (
                                <tr>
                                    <td
                                        colSpan="2"
                                        style={{
                                            ...styles.tableCell,
                                            textAlign: "center",
                                            color: "#9ca3af",
                                            padding: "2rem",
                                        }}
                                    >
                                        <div
                                            style={{
                                                fontSize: "3rem",
                                                marginBottom: "0.5rem",
                                            }}
                                        >
                                            📭
                                        </div>
                                        Tidak ada data
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
// ========== STAFF MANAGEMENT ==========
function StaffManagement({ admin }) {
    const [staff, setStaff] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "loket1",
    });
    const [formError, setFormError] = useState("");
    const [formLoading, setFormLoading] = useState(false);

    const fetchStaff = async () => {
        try {
            const response = await fetch("/admin/staff");
            const data = await response.json();
            setStaff(data.staff || []);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStaff();
    }, []);

    const handleFormChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const resetForm = () => {
        setFormData({
            name: "",
            email: "",
            password: "",
            role: "loket1",
        });
        setEditingId(null);
        setShowForm(false);
        setFormError("");
    };

    const handleEdit = (staffMember) => {
        setFormData({
            name: staffMember.name,
            email: staffMember.email,
            password: "",
            role: staffMember.role,
        });
        setEditingId(staffMember.id);
        setShowForm(true);
        setFormError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormLoading(true);
        setFormError("");

        try {
            const url = editingId
                ? `/admin/staff/${editingId}`
                : "/admin/staff/store";
            const method = editingId ? "PUT" : "POST";

            const payload = { ...formData };
            // Jika edit dan password kosong, hapus dari payload
            if (editingId && !formData.password) {
                delete payload.password;
            }

            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRF-TOKEN": document
                        .querySelector('meta[name="csrf-token"]')
                        .getAttribute("content"),
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (!response.ok) {
                setFormError(data.message || "Gagal menyimpan petugas");
                setFormLoading(false);
                return;
            }

            resetForm();
            fetchStaff();
            setFormLoading(false);
        } catch (err) {
            console.error(err);
            setFormError("Terjadi kesalahan");
            setFormLoading(false);
        }
    };

    const handleDelete = async (id, name) => {
        if (!confirm(`Yakin ingin menghapus petugas "${name}"?`)) return;

        try {
            const response = await fetch(`/admin/staff/${id}`, {
                method: "DELETE",
                headers: {
                    "X-CSRF-TOKEN": document
                        .querySelector('meta[name="csrf-token"]')
                        .getAttribute("content"),
                },
            });

            if (response.ok) {
                fetchStaff();
            } else {
                alert("Gagal menghapus petugas");
            }
        } catch (err) {
            console.error(err);
            alert("Terjadi kesalahan");
        }
    };

    const getRoleLabel = (role) => {
        if (role === "loket1") return "Loket 1";
        if (role === "loket2") return "Loket 2";
        return role;
    };

    const getRoleBadgeColor = (role) => {
        if (role === "loket1") return { bg: "#dbeafe", color: "#1e40af" };
        if (role === "loket2") return { bg: "#fef3c7", color: "#b45309" };
        return { bg: "#f3f4f6", color: "#374151" };
    };

    return (
        <div>
            {/* Page Header */}
            <div style={styles.pageHeader}>
                <h1 style={styles.pageTitle}>Kelola Petugas</h1>
                <p style={styles.pageSubtitle}>Manajemen akun petugas loket</p>
            </div>

            {/* Stats Cards */}
            <div style={styles.statsGrid}>
                <div
                    style={styles.statCard}
                    onMouseEnter={(e) =>
                        Object.assign(
                            e.currentTarget.style,
                            styles.statCardHover
                        )
                    }
                    onMouseLeave={(e) =>
                        Object.assign(e.currentTarget.style, {
                            transform: "translateY(0)",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                        })
                    }
                >
                    <p style={styles.statLabel}>Total Petugas</p>
                    <p style={{ ...styles.statValue, color: "#0f766e" }}>
                        {staff.length}
                    </p>
                </div>
                <div
                    style={styles.statCard}
                    onMouseEnter={(e) =>
                        Object.assign(
                            e.currentTarget.style,
                            styles.statCardHover
                        )
                    }
                    onMouseLeave={(e) =>
                        Object.assign(e.currentTarget.style, {
                            transform: "translateY(0)",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                        })
                    }
                >
                    <p style={styles.statLabel}>Petugas Loket 1</p>
                    <p style={{ ...styles.statValue, color: "#3b82f6" }}>
                        {staff.filter((s) => s.role === "loket1").length}
                    </p>
                </div>
                <div
                    style={styles.statCard}
                    onMouseEnter={(e) =>
                        Object.assign(
                            e.currentTarget.style,
                            styles.statCardHover
                        )
                    }
                    onMouseLeave={(e) =>
                        Object.assign(e.currentTarget.style, {
                            transform: "translateY(0)",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                        })
                    }
                >
                    <p style={styles.statLabel}>Petugas Loket 2</p>
                    <p style={{ ...styles.statValue, color: "#f59e0b" }}>
                        {staff.filter((s) => s.role === "loket2").length}
                    </p>
                </div>
            </div>

            {/* Main Content Card */}
            <div style={styles.contentCard}>
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "2rem",
                    }}
                >
                    <h2
                        style={{
                            fontSize: "1.4rem",
                            fontWeight: 700,
                            color: "#1f2937",
                        }}
                    >
                        Daftar Petugas
                    </h2>
                    <button
                        onClick={() => {
                            if (showForm && !editingId) {
                                resetForm();
                            } else {
                                resetForm();
                                setShowForm(true);
                            }
                        }}
                        style={
                            showForm && !editingId
                                ? styles.secondaryBtn
                                : styles.primaryBtn
                        }
                        onMouseEnter={(e) =>
                            (e.target.style.transform = "translateY(-2px)")
                        }
                        onMouseLeave={(e) =>
                            (e.target.style.transform = "translateY(0)")
                        }
                    >
                        {showForm && !editingId
                            ? "✕ Tutup Form"
                            : "+ Tambah Petugas"}
                    </button>
                </div>

                {/* Form */}
                {showForm && (
                    <div
                        style={{
                            background:
                                "linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)",
                            padding: "2rem",
                            borderRadius: "16px",
                            marginBottom: "2rem",
                            border: "2px dashed #d1d5db",
                        }}
                    >
                        <h3
                            style={{
                                fontSize: "1.2rem",
                                fontWeight: 700,
                                marginBottom: "1.5rem",
                                color: "#1f2937",
                            }}
                        >
                            {editingId
                                ? "✏️ Edit Petugas"
                                : "➕ Tambah Petugas Baru"}
                        </h3>

                        {formError && (
                            <div
                                style={{
                                    background: "#fee2e2",
                                    color: "#b91c1c",
                                    padding: "1rem",
                                    borderRadius: "12px",
                                    marginBottom: "1.5rem",
                                    fontSize: "0.9rem",
                                    border: "1px solid #fecaca",
                                }}
                            >
                                {formError}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div style={styles.formGrid}>
                                <div>
                                    <label style={styles.formLabel}>
                                        Nama Petugas
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleFormChange}
                                        placeholder="Nama lengkap"
                                        required
                                        style={styles.formInput}
                                        onFocus={(e) =>
                                            (e.target.style.borderColor =
                                                "#0f766e")
                                        }
                                        onBlur={(e) =>
                                            (e.target.style.borderColor =
                                                "#e5e7eb")
                                        }
                                    />
                                </div>

                                <div>
                                    <label style={styles.formLabel}>
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleFormChange}
                                        placeholder="email@pln.test"
                                        required
                                        style={styles.formInput}
                                        onFocus={(e) =>
                                            (e.target.style.borderColor =
                                                "#0f766e")
                                        }
                                        onBlur={(e) =>
                                            (e.target.style.borderColor =
                                                "#e5e7eb")
                                        }
                                    />
                                </div>

                                <div>
                                    <label style={styles.formLabel}>
                                        Password{" "}
                                        {editingId && (
                                            <span
                                                style={{
                                                    color: "#9ca3af",
                                                    fontWeight: 400,
                                                }}
                                            >
                                                (kosongkan jika tidak diubah)
                                            </span>
                                        )}
                                    </label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleFormChange}
                                        placeholder={
                                            editingId
                                                ? "••••••••"
                                                : "Minimal 8 karakter"
                                        }
                                        required={!editingId}
                                        minLength="8"
                                        style={styles.formInput}
                                        onFocus={(e) =>
                                            (e.target.style.borderColor =
                                                "#0f766e")
                                        }
                                        onBlur={(e) =>
                                            (e.target.style.borderColor =
                                                "#e5e7eb")
                                        }
                                    />
                                </div>

                                <div>
                                    <label style={styles.formLabel}>
                                        Loket
                                    </label>
                                    <select
                                        name="role"
                                        value={formData.role}
                                        onChange={handleFormChange}
                                        required
                                        style={styles.formInput}
                                        onFocus={(e) =>
                                            (e.target.style.borderColor =
                                                "#0f766e")
                                        }
                                        onBlur={(e) =>
                                            (e.target.style.borderColor =
                                                "#e5e7eb")
                                        }
                                    >
                                        <option value="loket1">Loket 1</option>
                                        <option value="loket2">Loket 2</option>
                                    </select>
                                </div>
                            </div>

                            <div
                                style={{
                                    display: "flex",
                                    gap: "1rem",
                                    marginTop: "1.5rem",
                                }}
                            >
                                <button
                                    type="submit"
                                    disabled={formLoading}
                                    style={{
                                        ...styles.primaryBtn,
                                        opacity: formLoading ? 0.7 : 1,
                                    }}
                                    onMouseEnter={(e) =>
                                        !formLoading &&
                                        (e.target.style.transform =
                                            "translateY(-2px)")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.target.style.transform =
                                            "translateY(0)")
                                    }
                                >
                                    {formLoading
                                        ? "⏳ Menyimpan..."
                                        : editingId
                                        ? "💾 Update Petugas"
                                        : "💾 Simpan Petugas"}
                                </button>

                                {editingId && (
                                    <button
                                        type="button"
                                        onClick={resetForm}
                                        style={styles.secondaryBtn}
                                        onMouseEnter={(e) =>
                                            (e.target.style.transform =
                                                "translateY(-2px)")
                                        }
                                        onMouseLeave={(e) =>
                                            (e.target.style.transform =
                                                "translateY(0)")
                                        }
                                    >
                                        ✕ Batal
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                )}

                {/* Table */}
                {loading ? (
                    <div
                        style={{
                            textAlign: "center",
                            padding: "3rem",
                            color: "#6b7280",
                        }}
                    >
                        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>
                            ⏳
                        </div>
                        <p>Memuat data...</p>
                    </div>
                ) : (
                    <div style={{ overflowX: "auto" }}>
                        <table style={styles.table}>
                            <thead>
                                <tr style={styles.tableHeader}>
                                    <th
                                        style={{
                                            ...styles.tableCell,
                                            borderTopLeftRadius: "12px",
                                        }}
                                    >
                                        Nama
                                    </th>
                                    <th style={styles.tableCell}>Email</th>
                                    <th style={styles.tableCell}>Loket</th>
                                    <th style={styles.tableCell}>Dibuat</th>
                                    <th
                                        style={{
                                            ...styles.tableCell,
                                            borderTopRightRadius: "12px",
                                        }}
                                    >
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {staff.map((staffMember, idx) => {
                                    const badgeColor = getRoleBadgeColor(
                                        staffMember.role
                                    );
                                    return (
                                        <tr
                                            key={staffMember.id}
                                            style={{
                                                ...styles.tableRow,
                                                background:
                                                    idx % 2 === 0
                                                        ? "white"
                                                        : "#fafafa",
                                            }}
                                            onMouseEnter={(e) =>
                                                (e.currentTarget.style.background =
                                                    "#f0fdf4")
                                            }
                                            onMouseLeave={(e) =>
                                                (e.currentTarget.style.background =
                                                    idx % 2 === 0
                                                        ? "white"
                                                        : "#fafafa")
                                            }
                                        >
                                            <td
                                                style={{
                                                    ...styles.tableCell,
                                                    fontWeight: 600,
                                                }}
                                            >
                                                {staffMember.name}
                                            </td>
                                            <td style={styles.tableCell}>
                                                {staffMember.email}
                                            </td>
                                            <td style={styles.tableCell}>
                                                <span
                                                    style={{
                                                        background:
                                                            badgeColor.bg,
                                                        color: badgeColor.color,
                                                        padding:
                                                            "0.25rem 0.75rem",
                                                        borderRadius: "6px",
                                                        fontSize: "0.85rem",
                                                        fontWeight: 600,
                                                    }}
                                                >
                                                    {getRoleLabel(
                                                        staffMember.role
                                                    )}
                                                </span>
                                            </td>
                                            <td
                                                style={{
                                                    ...styles.tableCell,
                                                    fontSize: "0.85rem",
                                                    color: "#6b7280",
                                                }}
                                            >
                                                {new Date(
                                                    staffMember.created_at
                                                ).toLocaleDateString("id-ID")}
                                            </td>
                                            <td style={styles.tableCell}>
                                                <div
                                                    style={{
                                                        display: "flex",
                                                        gap: "0.5rem",
                                                    }}
                                                >
                                                    <button
                                                        onClick={() =>
                                                            handleEdit(
                                                                staffMember
                                                            )
                                                        }
                                                        style={{
                                                            background:
                                                                "#3b82f6",
                                                            color: "white",
                                                            border: "none",
                                                            padding:
                                                                "0.5rem 1rem",
                                                            borderRadius: "8px",
                                                            cursor: "pointer",
                                                            fontSize: "0.85rem",
                                                            fontWeight: 600,
                                                            transition:
                                                                "all 0.2s",
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            e.target.style.background =
                                                                "#2563eb";
                                                            e.target.style.transform =
                                                                "translateY(-2px)";
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.target.style.background =
                                                                "#3b82f6";
                                                            e.target.style.transform =
                                                                "translateY(0)";
                                                        }}
                                                    >
                                                        ✏️ Edit
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            handleDelete(
                                                                staffMember.id,
                                                                staffMember.name
                                                            )
                                                        }
                                                        style={styles.dangerBtn}
                                                        onMouseEnter={(e) => {
                                                            e.target.style.background =
                                                                "linear-gradient(135deg, #b91c1c 0%, #991b1b 100%)";
                                                            e.target.style.transform =
                                                                "translateY(-2px)";
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.target.style.background =
                                                                "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)";
                                                            e.target.style.transform =
                                                                "translateY(0)";
                                                        }}
                                                    >
                                                        🗑️ Hapus
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

// ========== MAIN APP ADMIN ==========
function AdminApp() {
    const [admin, setAdmin] = useState(() => {
        const saved = sessionStorage.getItem("adminData");
        return saved ? JSON.parse(saved) : null;
    });
    const [currentPage, setCurrentPage] = useState("dashboard");

    const handleLogout = async () => {
        try {
            await fetch("/admin/logout", {
                method: "POST",
                headers: {
                    "X-CSRF-TOKEN": document
                        .querySelector('meta[name="csrf-token"]')
                        .getAttribute("content"),
                },
            });
        } catch (err) {
            console.error(err);
        }
        sessionStorage.removeItem("adminData");
        setAdmin(null);
    };

    if (!admin) {
        return <AdminLogin onLogin={setAdmin} />;
    }

    return (
        <div style={styles.appContainer}>
            {/* Sidebar */}
            <div style={styles.sidebar}>
                {/* Sidebar Header */}
                <div style={styles.sidebarHeader}>
                    <div
                        style={{
                            width: "60px",
                            height: "60px",
                            background: "white",
                            borderRadius: "14px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "2rem",
                            marginBottom: "1rem",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        }}
                    >
                        ⚡
                    </div>
                    <h1 style={styles.sidebarTitle}>PLN Admin</h1>
                    <p style={styles.sidebarSubtitle}>Queue Management</p>
                </div>

                {/* User Info */}
                <div
                    style={{
                        padding: "1rem 1.5rem",
                        margin: "0 1rem 1.5rem",
                        background: "rgba(255,255,255,0.1)",
                        borderRadius: "12px",
                    }}
                >
                    <div
                        style={{
                            width: "50px",
                            height: "50px",
                            background:
                                "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "1.5rem",
                            marginBottom: "0.75rem",
                        }}
                    >
                        👤
                    </div>
                    <p
                        style={{
                            color: "white",
                            fontWeight: 600,
                            fontSize: "0.95rem",
                            marginBottom: "0.25rem",
                        }}
                    >
                        {admin.name}
                    </p>
                    <p
                        style={{
                            color: "rgba(255,255,255,0.7)",
                            fontSize: "0.8rem",
                        }}
                    >
                        {admin.email}
                    </p>
                </div>

                {/* Navigation */}
                <nav>
                    <div
                        onClick={() => setCurrentPage("dashboard")}
                        style={styles.navItem(currentPage === "dashboard")}
                        onMouseEnter={(e) => {
                            if (currentPage !== "dashboard") {
                                e.currentTarget.style.background =
                                    "rgba(255,255,255,0.05)";
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (currentPage !== "dashboard") {
                                e.currentTarget.style.background =
                                    "transparent";
                            }
                        }}
                    >
                        <span style={{ fontSize: "1.3rem" }}>📊</span>
                        Dashboard
                    </div>

                    <div
                        onClick={() => setCurrentPage("staff")}
                        style={styles.navItem(currentPage === "staff")}
                        onMouseEnter={(e) => {
                            if (currentPage !== "staff") {
                                e.currentTarget.style.background =
                                    "rgba(255,255,255,0.05)";
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (currentPage !== "staff") {
                                e.currentTarget.style.background =
                                    "transparent";
                            }
                        }}
                    >
                        <span style={{ fontSize: "1.3rem" }}>👥</span>
                        Petugas
                    </div>

                    <div
                        onClick={() => setCurrentPage("report")}
                        style={styles.navItem(currentPage === "report")}
                        onMouseEnter={(e) => {
                            if (currentPage !== "report") {
                                e.currentTarget.style.background =
                                    "rgba(255,255,255,0.05)";
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (currentPage !== "report") {
                                e.currentTarget.style.background =
                                    "transparent";
                            }
                        }}
                    >
                        <span style={{ fontSize: "1.3rem" }}>📈</span>
                        Laporan
                    </div>
                </nav>

                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    style={styles.logoutBtn}
                    onMouseEnter={(e) => {
                        e.target.style.background = "rgba(239, 68, 68, 0.3)";
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.background = "rgba(239, 68, 68, 0.2)";
                    }}
                >
                    <span style={{ fontSize: "1.3rem" }}>🚪</span>
                    Logout
                </button>
            </div>

            {/* Main Content Area */}
            <div style={styles.mainContent}>
                {currentPage === "dashboard" && (
                    <DashboardContent admin={admin} />
                )}
                {currentPage === "staff" && <StaffManagement admin={admin} />}
                {currentPage === "report" && <ReportPage admin={admin} />}
            </div>
        </div>
    );
}

// ========== RENDER ==========
const root = ReactDOM.createRoot(document.getElementById("admin-app"));
root.render(<AdminApp />);
