import "./bootstrap";
import ReactDOM from "react-dom/client";
import api from "./utils/api";
import React, { useState, useEffect } from "react";

// ========== STYLES (konsisten dengan admin) ==========
const styles = {
    // Login
    loginContainer: {
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0f172a 0%, #1e40af 100%)",
        padding: "20px",
    },
    loginCard: {
        width: "100%",
        maxWidth: "440px",
        background: "white",
        borderRadius: "24px",
        padding: "3rem 2.5rem",
        boxShadow: "0 25px 50px rgba(0, 0, 0, 0.25)",
    },

    // Dashboard Container
    dashboardContainer: {
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        padding: "20px",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    },

    // Header
    header: {
        maxWidth: "1400px",
        margin: "0 auto 20px",
        background: "white",
        borderRadius: "16px",
        padding: "1.5rem 2rem",
        boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    },

    // Cards
    card: {
        background: "white",
        borderRadius: "20px",
        padding: "2rem",
        boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
        transition: "all 0.3s",
    },

    statCard: {
        background: "white",
        borderRadius: "16px",
        padding: "1.5rem",
        boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
        textAlign: "center",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    },

    // Buttons
    primaryBtn: {
        background: "linear-gradient(135deg, #0f766e 0%, #059669 100%)",
        color: "white",
        border: "none",
        padding: "1rem 1.5rem",
        borderRadius: "12px",
        cursor: "pointer",
        fontWeight: 700,
        fontSize: "1.1rem",
        boxShadow: "0 8px 20px rgba(15, 118, 110, 0.3)",
        transition: "all 0.2s",
        width: "100%",
    },

    successBtn: {
        background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
        color: "white",
        border: "none",
        padding: "1rem 1.5rem",
        borderRadius: "12px",
        cursor: "pointer",
        fontWeight: 700,
        fontSize: "1.1rem",
        transition: "all 0.2s",
    },

    warningBtn: {
        background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
        color: "white",
        border: "none",
        padding: "1rem 1.5rem",
        borderRadius: "12px",
        cursor: "pointer",
        fontWeight: 700,
        fontSize: "1.1rem",
        transition: "all 0.2s",
    },

    dangerBtn: {
        background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
        color: "white",
        border: "none",
        padding: "0.75rem 1.5rem",
        borderRadius: "10px",
        cursor: "pointer",
        fontWeight: 600,
        transition: "all 0.2s",
    },
};

// ========== LOGIN PETUGAS ==========
function StaffLogin({ onLogin }) {
    const [form, setForm] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const { data } = await api.post("/staff/login", form);

            if (!data.success) {
                throw new Error(data.message || "Login gagal");
            }

            const staffData = data.user;
            sessionStorage.setItem("staffData", JSON.stringify(staffData));
            onLogin(staffData);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                    err.message ||
                    "Login gagal, coba lagi."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.loginContainer}>
            <div style={styles.loginCard}>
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
                        }}
                    >
                        Portal Petugas
                    </h1>
                    <p style={{ color: "#6b7280", fontSize: "0.95rem" }}>
                        Login untuk mengelola antrian pelanggan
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
                        <label
                            style={{
                                display: "block",
                                fontSize: "0.85rem",
                                fontWeight: 600,
                                marginBottom: "0.5rem",
                                color: "#374151",
                            }}
                        >
                            Email Petugas
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            placeholder="loket1@pln.test"
                            style={{
                                width: "100%",
                                padding: "0.75rem 1rem",
                                border: "2px solid #e5e7eb",
                                borderRadius: "10px",
                                fontSize: "0.95rem",
                                outline: "none",
                                transition: "all 0.2s",
                            }}
                            onFocus={(e) =>
                                (e.target.style.borderColor = "#0f766e")
                            }
                            onBlur={(e) =>
                                (e.target.style.borderColor = "#e5e7eb")
                            }
                        />
                    </div>

                    <div style={{ marginBottom: "2rem" }}>
                        <label
                            style={{
                                display: "block",
                                fontSize: "0.85rem",
                                fontWeight: 600,
                                marginBottom: "0.5rem",
                                color: "#374151",
                            }}
                        >
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            required
                            placeholder="••••••••"
                            style={{
                                width: "100%",
                                padding: "0.75rem 1rem",
                                border: "2px solid #e5e7eb",
                                borderRadius: "10px",
                                fontSize: "0.95rem",
                                outline: "none",
                                transition: "all 0.2s",
                            }}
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
                            opacity: loading ? 0.7 : 1,
                            cursor: loading ? "not-allowed" : "pointer",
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

                    <p
                        style={{
                            marginTop: "1.5rem",
                            fontSize: "0.8rem",
                            color: "#9ca3af",
                            textAlign: "center",
                        }}
                    >
                        Default: loket1@pln.test / password123
                    </p>
                </form>
            </div>
        </div>
    );
}

// ========== LOKET DASHBOARD ==========
function LoketDashboard({ loket, staffName, onLogout }) {
    const [currentQueue, setCurrentQueue] = useState(null);
    const [waitingQueues, setWaitingQueues] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchData = async () => {
        try {
            const currentRes = await api
                .get(`/loket/${loket}/current`)
                .catch(() => ({ data: { queue: null } }));
            setCurrentQueue(currentRes.data.queue || null);

            const waitingRes = await api.get(`/loket/${loket}/waiting`);
            setWaitingQueues(waitingRes.data.queues || []);

            const statsRes = await api.get(`/loket/${loket}/stats`);
            setStats(statsRes.data.stats || null);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 3000);
        return () => clearInterval(interval);
    }, [loket]);

    const handleCallNext = async () => {
        setLoading(true);
        try {
            await api.post(`/loket/${loket}/call-next`);
            await fetchData();
            playSound();
        } catch (error) {
            alert(error.response?.data?.message || "Gagal memanggil antrian");
        }
        setLoading(false);
    };

    const handleComplete = async () => {
        if (!currentQueue) return;
        setLoading(true);
        try {
            await api.put(`/queue/${currentQueue.id}/complete`);
            await fetchData();
        } catch (error) {
            alert(
                error.response?.data?.message || "Gagal menyelesaikan antrian"
            );
        }
        setLoading(false);
    };

    const handleSkip = async () => {
        if (!currentQueue) return;
        if (!confirm("Yakin ingin melewati antrian ini?")) return;
        setLoading(true);
        try {
            await api.put(`/queue/${currentQueue.id}/cancel`);
            await fetchData();
        } catch (error) {
            alert(error.response?.data?.message || "Gagal membatalkan antrian");
        }
        setLoading(false);
    };

    const handleRecall = () => {
        if (!currentQueue) return;
        playSound();
    };

    const playSound = () => {
        const audio = new Audio("/notification.mp3");
        audio.play().catch(() => {});
    };

    const formatDuration = (ms) => {
        if (!ms || ms < 0) return "-";
        const totalSec = Math.floor(ms / 1000);
        const m = Math.floor(totalSec / 60);
        const s = totalSec % 60;
        if (m === 0) return `${s}s`;
        return `${m}m ${s}s`;
    };

    const getWaitAndServiceTime = () => {
        if (!currentQueue) return { wait: "-", service: "-" };

        const created = currentQueue.created_at
            ? new Date(currentQueue.created_at)
            : null;
        const called = currentQueue.called_at
            ? new Date(currentQueue.called_at)
            : null;
        const now = new Date();

        let waitMs = null;
        let serviceMs = null;

        if (created && called) {
            waitMs = called - created;
        }
        if (called) {
            serviceMs = now - called;
        }

        return {
            wait: formatDuration(waitMs),
            service: formatDuration(serviceMs),
        };
    };

    const { wait, service } = getWaitAndServiceTime();

    return (
        <div style={styles.dashboardContainer}>
            {/* Header */}
            <div style={styles.header}>
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                    }}
                >
                    <div
                        style={{
                            width: "60px",
                            height: "60px",
                            background:
                                loket === "1"
                                    ? "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"
                                    : "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                            borderRadius: "14px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "2rem",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        }}
                    >
                        🏢
                    </div>
                    <div>
                        <h1
                            style={{
                                fontSize: "1.8rem",
                                fontWeight: 800,
                                color: "#1f2937",
                                margin: 0,
                            }}
                        >
                            Loket {loket}
                        </h1>
                        <p
                            style={{
                                color: "#6b7280",
                                fontSize: "0.9rem",
                                margin: 0,
                            }}
                        >
                            Petugas: <strong>{staffName}</strong>
                        </p>
                    </div>
                </div>

                <button
                    onClick={onLogout}
                    style={styles.dangerBtn}
                    onMouseEnter={(e) =>
                        (e.target.style.transform = "translateY(-2px)")
                    }
                    onMouseLeave={(e) =>
                        (e.target.style.transform = "translateY(0)")
                    }
                >
                    🚪 Logout
                </button>
            </div>

            {/* Main Content */}
            <div
                style={{
                    maxWidth: "1400px",
                    margin: "0 auto",
                    display: "grid",
                    gridTemplateColumns: "2fr 1fr",
                    gap: "20px",
                }}
            >
                {/* Left Column - Current Queue */}
                <div>
                    {/* Current Queue Card */}
                    <div style={{ ...styles.card, marginBottom: "20px" }}>
                        <h2
                            style={{
                                fontSize: "1.4rem",
                                fontWeight: 700,
                                marginBottom: "1.5rem",
                                color: "#1f2937",
                            }}
                        >
                            🎯 Antrian Saat Ini
                        </h2>

                        {currentQueue ? (
                            <div>
                                {/* Queue Number Display */}
                                <div
                                    style={{
                                        background:
                                            "linear-gradient(135deg, #0f766e 0%, #059669 100%)",
                                        padding: "2.5rem",
                                        borderRadius: "16px",
                                        textAlign: "center",
                                        marginBottom: "1.5rem",
                                        boxShadow:
                                            "0 8px 25px rgba(15, 118, 110, 0.3)",
                                    }}
                                >
                                    <p
                                        style={{
                                            color: "rgba(255,255,255,0.9)",
                                            fontSize: "1rem",
                                            margin: "0 0 10px",
                                        }}
                                    >
                                        Nomor Antrian
                                    </p>
                                    <p
                                        style={{
                                            color: "white",
                                            fontSize: "4.5rem",
                                            fontWeight: 900,
                                            margin: "10px 0",
                                            letterSpacing: "8px",
                                            textShadow:
                                                "0 4px 20px rgba(0,0,0,0.2)",
                                        }}
                                    >
                                        {currentQueue.queue_number}
                                    </p>
                                    <p
                                        style={{
                                            color: "rgba(255,255,255,0.9)",
                                            fontSize: "1.2rem",
                                            margin: "10px 0 0",
                                            fontWeight: 600,
                                        }}
                                    >
                                        {currentQueue.service?.name}
                                    </p>
                                </div>

                                {/* Customer Info */}
                                <div
                                    style={{
                                        background:
                                            "linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)",
                                        padding: "1.5rem",
                                        borderRadius: "12px",
                                        marginBottom: "1.5rem",
                                    }}
                                >
                                    <div
                                        style={{
                                            display: "grid",
                                            gridTemplateColumns: "1fr 1fr",
                                            gap: "1rem",
                                            marginBottom: "1rem",
                                        }}
                                    >
                                        <div>
                                            <span
                                                style={{
                                                    color: "#6b7280",
                                                    fontSize: "0.85rem",
                                                    fontWeight: 600,
                                                }}
                                            >
                                                Nama Pelanggan:
                                            </span>
                                            <p
                                                style={{
                                                    fontSize: "1.1rem",
                                                    fontWeight: 700,
                                                    color: "#1f2937",
                                                    margin: "0.25rem 0 0",
                                                }}
                                            >
                                                {currentQueue.customer_name}
                                            </p>
                                        </div>
                                        <div>
                                            <span
                                                style={{
                                                    color: "#6b7280",
                                                    fontSize: "0.85rem",
                                                    fontWeight: 600,
                                                }}
                                            >
                                                ID Pelanggan:
                                            </span>
                                            <p
                                                style={{
                                                    fontSize: "1.1rem",
                                                    fontWeight: 700,
                                                    color: "#1f2937",
                                                    margin: "0.25rem 0 0",
                                                }}
                                            >
                                                {currentQueue.customer_id}
                                            </p>
                                        </div>
                                    </div>

                                    <div
                                        style={{
                                            display: "grid",
                                            gridTemplateColumns: "1fr 1fr",
                                            gap: "1rem",
                                        }}
                                    >
                                        <div>
                                            <span
                                                style={{
                                                    color: "#6b7280",
                                                    fontSize: "0.85rem",
                                                    fontWeight: 600,
                                                }}
                                            >
                                                Waktu Tunggu:
                                            </span>
                                            <p
                                                style={{
                                                    fontSize: "1.1rem",
                                                    fontWeight: 700,
                                                    color: "#3b82f6",
                                                    margin: "0.25rem 0 0",
                                                }}
                                            >
                                                {wait}
                                            </p>
                                        </div>
                                        <div>
                                            <span
                                                style={{
                                                    color: "#6b7280",
                                                    fontSize: "0.85rem",
                                                    fontWeight: 600,
                                                }}
                                            >
                                                Durasi Layanan:
                                            </span>
                                            <p
                                                style={{
                                                    fontSize: "1.1rem",
                                                    fontWeight: 700,
                                                    color: "#f59e0b",
                                                    margin: "0.25rem 0 0",
                                                }}
                                            >
                                                {service}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns: "1fr 1fr 1fr",
                                        gap: "1rem",
                                    }}
                                >
                                    <button
                                        onClick={handleComplete}
                                        disabled={loading}
                                        style={{
                                            ...styles.successBtn,
                                            opacity: loading ? 0.7 : 1,
                                            cursor: loading
                                                ? "not-allowed"
                                                : "pointer",
                                        }}
                                        onMouseEnter={(e) =>
                                            !loading &&
                                            (e.target.style.transform =
                                                "translateY(-2px)")
                                        }
                                        onMouseLeave={(e) =>
                                            (e.target.style.transform =
                                                "translateY(0)")
                                        }
                                    >
                                        ✅ Selesai
                                    </button>
                                    <button
                                        onClick={handleSkip}
                                        disabled={loading}
                                        style={{
                                            ...styles.warningBtn,
                                            opacity: loading ? 0.7 : 1,
                                            cursor: loading
                                                ? "not-allowed"
                                                : "pointer",
                                        }}
                                        onMouseEnter={(e) =>
                                            !loading &&
                                            (e.target.style.transform =
                                                "translateY(-2px)")
                                        }
                                        onMouseLeave={(e) =>
                                            (e.target.style.transform =
                                                "translateY(0)")
                                        }
                                    >
                                        ⏭️ Lewati
                                    </button>
                                    <button
                                        onClick={handleRecall}
                                        disabled={loading}
                                        style={{
                                            background:
                                                "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                                            color: "white",
                                            border: "none",
                                            padding: "1rem 1.5rem",
                                            borderRadius: "12px",
                                            cursor: loading
                                                ? "not-allowed"
                                                : "pointer",
                                            fontWeight: 700,
                                            fontSize: "1.1rem",
                                            transition: "all 0.2s",
                                            opacity: loading ? 0.7 : 1,
                                        }}
                                        onMouseEnter={(e) =>
                                            !loading &&
                                            (e.target.style.transform =
                                                "translateY(-2px)")
                                        }
                                        onMouseLeave={(e) =>
                                            (e.target.style.transform =
                                                "translateY(0)")
                                        }
                                    >
                                        🔊 Panggil Ulang
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div
                                style={{
                                    textAlign: "center",
                                    padding: "4rem 2rem",
                                    color: "#9ca3af",
                                }}
                            >
                                <div
                                    style={{
                                        fontSize: "4rem",
                                        marginBottom: "1rem",
                                    }}
                                >
                                    📭
                                </div>
                                <p
                                    style={{
                                        fontSize: "1.3rem",
                                        fontWeight: 600,
                                        color: "#6b7280",
                                        marginBottom: "0.5rem",
                                    }}
                                >
                                    Tidak ada antrian aktif
                                </p>
                                <p style={{ fontSize: "0.95rem" }}>
                                    Klik tombol "Panggil Antrian Berikutnya"
                                    untuk memulai
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Call Next Button */}
                    <button
                        onClick={handleCallNext}
                        disabled={loading || currentQueue !== null}
                        style={{
                            ...styles.primaryBtn,
                            background: currentQueue
                                ? "#d1d5db"
                                : "linear-gradient(135deg, #0f766e 0%, #059669 100%)",
                            color: currentQueue ? "#9ca3af" : "white",
                            cursor: currentQueue ? "not-allowed" : "pointer",
                            fontSize: "1.3rem",
                            padding: "1.5rem",
                            boxShadow: currentQueue
                                ? "none"
                                : "0 8px 25px rgba(15, 118, 110, 0.3)",
                        }}
                        onMouseEnter={(e) =>
                            !currentQueue &&
                            (e.target.style.transform = "translateY(-2px)")
                        }
                        onMouseLeave={(e) =>
                            (e.target.style.transform = "translateY(0)")
                        }
                    >
                        📢 Panggil Antrian Berikutnya
                    </button>
                </div>

                {/* Right Column */}
                <div>
                    {/* Stats Card */}
                    {stats && (
                        <div style={{ ...styles.card, marginBottom: "20px" }}>
                            <h2
                                style={{
                                    fontSize: "1.3rem",
                                    fontWeight: 700,
                                    marginBottom: "1.5rem",
                                    color: "#1f2937",
                                }}
                            >
                                📊 Statistik Hari Ini
                            </h2>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "1fr 1fr",
                                    gap: "1rem",
                                }}
                            >
                                <div
                                    style={{
                                        ...styles.statCard,
                                        background:
                                            "linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)",
                                    }}
                                    onMouseEnter={(e) =>
                                        (e.currentTarget.style.transform =
                                            "translateY(-4px)")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.currentTarget.style.transform =
                                            "translateY(0)")
                                    }
                                >
                                    <p
                                        style={{
                                            fontSize: "2.5rem",
                                            fontWeight: 900,
                                            margin: "0 0 0.25rem",
                                            color: "#1e40af",
                                        }}
                                    >
                                        {stats.total_queues}
                                    </p>
                                    <p
                                        style={{
                                            fontSize: "0.85rem",
                                            color: "#6b7280",
                                            margin: 0,
                                            fontWeight: 600,
                                        }}
                                    >
                                        Total
                                    </p>
                                </div>

                                <div
                                    style={{
                                        ...styles.statCard,
                                        background:
                                            "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
                                    }}
                                    onMouseEnter={(e) =>
                                        (e.currentTarget.style.transform =
                                            "translateY(-4px)")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.currentTarget.style.transform =
                                            "translateY(0)")
                                    }
                                >
                                    <p
                                        style={{
                                            fontSize: "2.5rem",
                                            fontWeight: 900,
                                            margin: "0 0 0.25rem",
                                            color: "#d97706",
                                        }}
                                    >
                                        {stats.waiting}
                                    </p>
                                    <p
                                        style={{
                                            fontSize: "0.85rem",
                                            color: "#6b7280",
                                            margin: 0,
                                            fontWeight: 600,
                                        }}
                                    >
                                        Menunggu
                                    </p>
                                </div>

                                <div
                                    style={{
                                        ...styles.statCard,
                                        background:
                                            "linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)",
                                    }}
                                    onMouseEnter={(e) =>
                                        (e.currentTarget.style.transform =
                                            "translateY(-4px)")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.currentTarget.style.transform =
                                            "translateY(0)")
                                    }
                                >
                                    <p
                                        style={{
                                            fontSize: "2.5rem",
                                            fontWeight: 900,
                                            margin: "0 0 0.25rem",
                                            color: "#16a34a",
                                        }}
                                    >
                                        {stats.completed}
                                    </p>
                                    <p
                                        style={{
                                            fontSize: "0.85rem",
                                            color: "#6b7280",
                                            margin: 0,
                                            fontWeight: 600,
                                        }}
                                    >
                                        Selesai
                                    </p>
                                </div>

                                <div
                                    style={{
                                        ...styles.statCard,
                                        background:
                                            "linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)",
                                    }}
                                    onMouseEnter={(e) =>
                                        (e.currentTarget.style.transform =
                                            "translateY(-4px)")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.currentTarget.style.transform =
                                            "translateY(0)")
                                    }
                                >
                                    <p
                                        style={{
                                            fontSize: "2.5rem",
                                            fontWeight: 900,
                                            margin: "0 0 0.25rem",
                                            color: "#dc2626",
                                        }}
                                    >
                                        {stats.cancelled}
                                    </p>
                                    <p
                                        style={{
                                            fontSize: "0.85rem",
                                            color: "#6b7280",
                                            margin: 0,
                                            fontWeight: 600,
                                        }}
                                    >
                                        Dibatalkan
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Waiting List */}
                    <div style={styles.card}>
                        <h2
                            style={{
                                fontSize: "1.3rem",
                                fontWeight: 700,
                                marginBottom: "1rem",
                                color: "#1f2937",
                            }}
                        >
                            📋 Daftar Menunggu ({waitingQueues.length})
                        </h2>
                        <div style={{ maxHeight: "500px", overflowY: "auto" }}>
                            {waitingQueues.length > 0 ? (
                                waitingQueues.map((queue, index) => (
                                    <div
                                        key={queue.id}
                                        style={{
                                            padding: "1rem",
                                            background:
                                                index === 0
                                                    ? "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)"
                                                    : "#f9fafb",
                                            borderRadius: "12px",
                                            marginBottom: "0.75rem",
                                            border:
                                                index === 0
                                                    ? "2px solid #f59e0b"
                                                    : "1px solid #e5e7eb",
                                            transition: "all 0.2s",
                                        }}
                                        onMouseEnter={(e) => {
                                            if (index !== 0)
                                                e.currentTarget.style.background =
                                                    "#f0fdf4";
                                        }}
                                        onMouseLeave={(e) => {
                                            if (index !== 0)
                                                e.currentTarget.style.background =
                                                    "#f9fafb";
                                        }}
                                    >
                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                            }}
                                        >
                                            <div>
                                                <p
                                                    style={{
                                                        fontSize: "1.3rem",
                                                        fontWeight: 800,
                                                        margin: "0 0 0.25rem",
                                                        color: "#0f766e",
                                                    }}
                                                >
                                                    {queue.queue_number}
                                                </p>
                                                <p
                                                    style={{
                                                        fontSize: "0.9rem",
                                                        color: "#6b7280",
                                                        margin: 0,
                                                    }}
                                                >
                                                    {queue.service?.name}
                                                </p>
                                            </div>
                                            {index === 0 && (
                                                <span
                                                    style={{
                                                        background: "#f59e0b",
                                                        color: "white",
                                                        padding:
                                                            "0.25rem 0.75rem",
                                                        borderRadius: "6px",
                                                        fontSize: "0.75rem",
                                                        fontWeight: 700,
                                                    }}
                                                >
                                                    BERIKUTNYA
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div
                                    style={{
                                        textAlign: "center",
                                        padding: "3rem 1rem",
                                        color: "#9ca3af",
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
                                    <p style={{ fontSize: "0.95rem" }}>
                                        Tidak ada antrian menunggu
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ========== MAIN APP ==========
function PetugasApp() {
    const [staff, setStaff] = useState(() => {
        const saved = sessionStorage.getItem("staffData");
        return saved ? JSON.parse(saved) : null;
    });

    if (!staff) {
        return <StaffLogin onLogin={setStaff} />;
    }

    return (
        <LoketDashboard
            loket={staff.role === "loket1" ? "1" : "2"}
            staffName={staff.name}
            onLogout={() => {
                sessionStorage.removeItem("staffData");
                setStaff(null);
            }}
        />
    );
}

// ========== RENDER ==========
const root = ReactDOM.createRoot(document.getElementById("petugas-app"));
root.render(<PetugasApp />);
