import "./bootstrap";
import React, { useState, useEffect, createContext, useContext } from "react";
import ReactDOM from "react-dom/client";
import {
    BrowserRouter,
    Routes,
    Route,
    useNavigate,
    useParams,
} from "react-router-dom";
import api from "./utils/api";

// ========== CONTEXTS ==========
const ThemeContext = createContext();
const ToastContext = createContext();
const FontSizeContext = createContext();

const useTheme = () => useContext(ThemeContext);
const useToast = () => useContext(ToastContext);
const useFontSize = () => useContext(FontSizeContext);

// ========== PROVIDERS ==========
function ThemeProvider({ children }) {
    const [isDark, setIsDark] = useState(
        localStorage.getItem("darkMode") === "true"
    );

    const toggleTheme = () => {
        setIsDark(!isDark);
        localStorage.setItem("darkMode", !isDark);
    };

    return (
        <ThemeContext.Provider value={{ isDark, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

function FontSizeProvider({ children }) {
    const [fontSize, setFontSize] = useState(
        localStorage.getItem("fontSize") || "normal"
    );

    const sizes = { small: 0.9, normal: 1, large: 1.15 };

    const cycleFontSize = () => {
        const next =
            fontSize === "small"
                ? "normal"
                : fontSize === "normal"
                ? "large"
                : "small";
        setFontSize(next);
        localStorage.setItem("fontSize", next);
    };

    return (
        <FontSizeContext.Provider value={{ fontSize, sizes, cycleFontSize }}>
            {children}
        </FontSizeContext.Provider>
    );
}

function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const addToast = (message, type = "info") => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, message, type }]);
        setTimeout(
            () => setToasts((prev) => prev.filter((t) => t.id !== id)),
            3000
        );
    };

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <div
                style={{
                    position: "fixed",
                    top: "20px",
                    right: "20px",
                    zIndex: 9999,
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                }}
            >
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        style={{
                            background:
                                toast.type === "success"
                                    ? "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)"
                                    : toast.type === "error"
                                    ? "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)"
                                    : "linear-gradient(135deg, #0f766e 0%, #059669 100%)",
                            color: "white",
                            padding: "1rem 1.5rem",
                            borderRadius: "12px",
                            boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
                            minWidth: "300px",
                            fontWeight: 600,
                            animation: "slideInRight 0.3s ease-out",
                        }}
                    >
                        {toast.type === "success" && "✅ "}
                        {toast.type === "error" && "❌ "}
                        {toast.type === "info" && "ℹ️ "}
                        {toast.message}
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}

// ========== COMPONENTS ==========
const PLNLogo = ({ size = "normal" }) => {
    const sizes = {
        small: 50,
        normal: 70,
        large: 90,
    };

    return (
        <img
            src="/images/LogoPLNN.png"
            alt="PLN Logo"
            style={{
                width: sizes[size],
                height: sizes[size],
                display: "block",
                margin: "0 auto 1rem",
            }}
        />
    );
};

const LoadingSpinner = () => (
    <div
        style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
        }}
    >
        {[0, 1, 2].map((i) => (
            <div
                key={i}
                style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: "white",
                    animation: "bounce 1.4s infinite ease-in-out both",
                    animationDelay: `${-0.32 + i * 0.16}s`,
                }}
            ></div>
        ))}
    </div>
);

// Skeleton Loading
const SkeletonCard = ({ isDark }) => (
    <div
        style={{
            background: isDark ? "#2a2a3e" : "#f3f4f6",
            borderRadius: "16px",
            padding: "1.5rem",
            animation: "shimmer 2s infinite",
            backgroundSize: "200% 100%",
            backgroundImage: isDark
                ? "linear-gradient(90deg, #2a2a3e 0%, #3a3a4e 50%, #2a2a3e 100%)"
                : "linear-gradient(90deg, #f3f4f6 0%, #e5e7eb 50%, #f3f4f6 100%)",
        }}
    >
        <div
            style={{
                width: "60px",
                height: "60px",
                background: isDark ? "#3a3a4e" : "#e5e7eb",
                borderRadius: "50%",
                margin: "0 auto 1rem",
            }}
        ></div>
        <div
            style={{
                width: "80%",
                height: "20px",
                background: isDark ? "#3a3a4e" : "#e5e7eb",
                borderRadius: "8px",
                margin: "0 auto",
            }}
        ></div>
    </div>
);

// Settings Bar dengan Dark Mode & Font Size
function SettingsBar() {
    const { isDark, toggleTheme } = useTheme();
    const { cycleFontSize, fontSize } = useFontSize();

    return (
        <div
            style={{
                position: "fixed",
                top: "20px",
                left: "20px",
                display: "flex",
                gap: "12px",
                zIndex: 999,
            }}
        >
            <button
                onClick={cycleFontSize}
                style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    border: "none",
                    background: isDark ? "#2a2a3e" : "white",
                    color: isDark ? "#fff" : "#1f2937",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                    cursor: "pointer",
                    fontSize:
                        fontSize === "small"
                            ? "0.9rem"
                            : fontSize === "large"
                            ? "1.4rem"
                            : "1.1rem",
                    fontWeight: "bold",
                    transition: "all 0.3s",
                }}
                onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
                onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                title="Ukuran Font"
            >
                A
            </button>
            <button
                onClick={toggleTheme}
                style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    border: "none",
                    background: isDark
                        ? "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)"
                        : "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                    cursor: "pointer",
                    fontSize: "1.4rem",
                    transition: "all 0.3s",
                }}
                onMouseEnter={(e) =>
                    (e.target.style.transform = "scale(1.1) rotate(20deg)")
                }
                onMouseLeave={(e) =>
                    (e.target.style.transform = "scale(1) rotate(0deg)")
                }
                title={isDark ? "Light Mode" : "Dark Mode"}
            >
                {isDark ? "☀️" : "🌙"}
            </button>
        </div>
    );
}

// Offline Indicator
function OfflineIndicator() {
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);
        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);
        return () => {
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
        };
    }, []);

    if (isOnline) return null;

    return (
        <div
            style={{
                position: "fixed",
                bottom: "20px",
                left: "50%",
                transform: "translateX(-50%)",
                background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
                color: "white",
                padding: "12px 24px",
                borderRadius: "30px",
                boxShadow: "0 4px 15px rgba(220,38,38,0.4)",
                zIndex: 9999,
                fontWeight: 600,
                animation: "shake 0.5s infinite",
            }}
        >
            🔴 Tidak ada koneksi internet
        </div>
    );
}


// ========== GLOBAL STYLES ==========
const getStyles = (isDark, fontScale = 1) => ({
    container: {
        minHeight: "100vh",
        background: isDark
            ? "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)"
            : "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        padding: "20px",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        fontSize: `${fontScale}rem`,
        position: "relative",
    },

    card: {
        background: isDark ? "rgba(30,30,46,0.95)" : "white",
        backdropFilter: "blur(10px)",
        borderRadius: "24px",
        padding: "3rem 2.5rem",
        boxShadow: isDark
            ? "0 25px 50px rgba(0, 0, 0, 0.5)"
            : "0 25px 50px rgba(0, 0, 0, 0.1)",
        maxWidth: "500px",
        width: "100%",
        margin: "0 auto",
        border: isDark ? "1px solid rgba(255,255,255,0.1)" : "none",
    },

    pageTitle: {
    fontSize: '2.2rem',
    fontWeight: 800,
    marginBottom: '0.5rem',
    color: isDark ? 'white' : 'black', // Warna teks langsung
    textAlign: 'center',
    // Hapus WebkitBackgroundClip dan WebkitTextFillColor
    },


    formLabel: {
        display: "block",
        fontSize: "0.9rem",
        fontWeight: 600,
        color: isDark ? "#e5e7eb" : "#374151",
        marginBottom: "0.5rem",
    },

    formInput: {
        width: "100%",
        padding: "0.9rem 1.2rem",
        border: "2px solid",
        borderColor: isDark ? "#374151" : "#e5e7eb",
        background: isDark ? "#1f2937" : "white",
        color: isDark ? "#fff" : "#1f2937",
        borderRadius: "12px",
        fontSize: "1rem",
        outline: "none",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        marginBottom: "1.5rem",
    },

    primaryBtn: {
        width: "100%",
        padding: "1.1rem",
        background: "linear-gradient(135deg, #0f766e 0%, #059669 100%)",
        color: "white",
        border: "none",
        borderRadius: "14px",
        fontSize: "1.15rem",
        fontWeight: 700,
        cursor: "pointer",
        boxShadow: "0 10px 25px rgba(15, 118, 110, 0.4)",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    },

    serviceCard: (isSelected) => ({
        border: "2px solid",
        borderColor: isSelected ? "#0f766e" : isDark ? "#374151" : "#e5e7eb",
        background: isSelected
            ? "linear-gradient(135deg, #0f766e 0%, #059669 100%)"
            : isDark
            ? "#1f2937"
            : "white",
        borderRadius: "18px",
        padding: "1.8rem 1.2rem",
        textAlign: "center",
        cursor: "pointer",
        color: isSelected ? "white" : isDark ? "#fff" : "#1f2937",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        boxShadow: isSelected
            ? "0 15px 40px rgba(15, 118, 110, 0.4)"
            : isDark
            ? "0 4px 12px rgba(0,0,0,0.3)"
            : "0 4px 12px rgba(0,0,0,0.06)",
        transform: isSelected
            ? "translateY(-6px) scale(1.03)"
            : "translateY(0)",
    }),
});

// ========== CSS ANIMATIONS ==========
const GlobalStyles = () => (
    <style>{`
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes bounce {
            0%, 80%, 100% { transform: scale(0); }
            40% { transform: scale(1); }
        }
        
        @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(-50%) rotate(0deg); }
            25% { transform: translateX(-50%) rotate(-2deg); }
            75% { transform: translateX(-50%) rotate(2deg); }
        }
        
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
    `}</style>
);

function LoginUser() {
    const navigate = useNavigate();
    const { addToast } = useToast();
    const { isDark } = useTheme();
    const { sizes, fontSize } = useFontSize();
    const styles = getStyles(isDark, sizes[fontSize]);

    const [formData, setFormData] = useState({
        customer_id: "",
        customer_name: "",
        phone: "",
    });
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        addToast("Memproses login...", "info");

        setTimeout(() => {
            sessionStorage.setItem("userData", JSON.stringify(formData));
            addToast("Login berhasil!", "success");
            navigate("/dashboard");
        }, 1000);
    };

    return (
        <div style={styles.container}>
            <GlobalStyles />
            <SettingsBar />
            <OfflineIndicator/>

            {/* Decorative Circles */}
            <div
                style={{
                    position: "absolute",
                    width: "500px",
                    height: "500px",
                    background: "rgba(15, 118, 110, 0.1)",
                    borderRadius: "50%",
                    top: "-200px",
                    right: "-200px",
                    filter: "blur(100px)",
                }}
            ></div>
            <div
                style={{
                    position: "absolute",
                    width: "400px",
                    height: "400px",
                    background: "rgba(5, 150, 105, 0.1)",
                    borderRadius: "50%",
                    bottom: "-150px",
                    left: "-150px",
                    filter: "blur(100px)",
                }}
            ></div>

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: "100vh",
                    position: "relative",
                    zIndex: 1,
                }}
            >
                <div
                    style={{
                        ...styles.card,
                        animation: "fadeIn 0.6s ease-out",
                    }}
                >
                    <PLNLogo size="large" />

                    <h1 
                        style={{ 
                            ...styles.pageTitle, 
                            fontSize: "2rem",
                            fontFamily: "'Figtree', ui-sans-serif, system-ui, sans-serif",
                            fontWeight: 800,
                            color: isDark ? "#ffffff" : "#1f2937",
                            marginBottom: "8px"
                        }}
                    >
                        Selamat Datang
                    </h1>
                    <p
                        style={{
                            ...styles.formLabel,
                            textAlign: "center",
                            marginBottom: "2rem",
                            fontSize: `${sizes[fontSize]}rem`,
                        }}
                    >
                        Sistem Antrian Digital PLN
                    </p>

                    <form onSubmit={handleSubmit}>
                        <div>
                            <label style={{ ...styles.formLabel, fontSize: `${sizes[fontSize]}rem` }}>
                                📋 ID Pelanggan
                            </label>
                            <input
                                type="text"
                                placeholder="Masukkan ID Pelanggan"
                                value={formData.customer_id}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        customer_id: e.target.value,
                                    })
                                }
                                required
                                style={{ ...styles.formInput, fontSize: `${sizes[fontSize]}rem` }}
                                onFocus={(e) =>
                                    (e.target.style.borderColor = "#0f766e")
                                }
                                onBlur={(e) =>
                                    (e.target.style.borderColor = isDark
                                        ? "#374151"
                                        : "#e5e7eb")
                                }
                            />
                        </div>

                        <div>
                            <label style={{ ...styles.formLabel, fontSize: `${sizes[fontSize]}rem` }}>
                                👤 Nama Lengkap
                            </label>
                            <input
                                type="text"
                                placeholder="Masukkan Nama Lengkap"
                                value={formData.customer_name}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        customer_name: e.target.value,
                                    })
                                }
                                required
                                style={{ ...styles.formInput, fontSize: `${sizes[fontSize]}rem` }}
                                onFocus={(e) =>
                                    (e.target.style.borderColor = "#0f766e")
                                }
                                onBlur={(e) =>
                                    (e.target.style.borderColor = isDark
                                        ? "#374151"
                                        : "#e5e7eb")
                                }
                            />
                        </div>

                        <div>
                            <label style={{ ...styles.formLabel, fontSize: `${sizes[fontSize]}rem` }}>
                                📱 Nomor Telepon
                            </label>
                            <input
                                type="tel"
                                placeholder="08xx xxxx xxxx"
                                value={formData.phone}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        phone: e.target.value,
                                    })
                                }
                                required
                                style={{ ...styles.formInput, fontSize: `${sizes[fontSize]}rem` }}
                                onFocus={(e) =>
                                    (e.target.style.borderColor = "#0f766e")
                                }
                                onBlur={(e) =>
                                    (e.target.style.borderColor = isDark
                                        ? "#374151"
                                        : "#e5e7eb")
                                }
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            style={{
                                ...styles.primaryBtn,
                                fontSize: `${sizes[fontSize]}rem`,
                                opacity: isLoading ? 0.7 : 1,
                                cursor: isLoading ? "not-allowed" : "pointer",
                            }}
                            onMouseEnter={(e) =>
                                !isLoading &&
                                (e.target.style.transform = "translateY(-2px)")
                            }
                            onMouseLeave={(e) =>
                                (e.target.style.transform = "translateY(0)")
                            }
                        >
                            {isLoading ? <LoadingSpinner /> : "🚀 Lanjutkan"}
                        </button>
                    </form>

                    <p
                        style={{
                            textAlign: "center",
                            marginTop: "1.5rem",
                            fontSize: `${sizes[fontSize] * 0.8}rem`,
                            color: isDark ? "#9ca3af" : "#6b7280",
                        }}
                    >
                        © 2025 PLN - Sistem Antrian Digital
                    </p>
                </div>
            </div>
        </div>
    );
}


// ========== DASHBOARD PAGE ==========
function Dashboard() {
    const navigate = useNavigate();
    const { addToast } = useToast();
    const { isDark } = useTheme();
    const { sizes, fontSize } = useFontSize();
    const styles = getStyles(isDark, sizes[fontSize]);

    const [userData, setUserData] = useState(null);
    const [services, setServices] = useState([]);
    const [selectedService, setSelectedService] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const data = JSON.parse(sessionStorage.getItem("userData"));
        if (!data) {
            addToast("Silakan login terlebih dahulu", "error");
            navigate("/");
            return;
        }

        setUserData(data);
        console.log("Fetching services...");

        api.get("/services")
            .then((res) => {
                console.log("Services response:", res.data); // 👈 Debug
                setServices(res.data || []);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching services:", error); // 👈 Debug
                addToast("Gagal memuat layanan", "error");
                setLoading(false);
            });
    }, []);

    const handleGetNumber = async () => {
        if (!selectedService) {
            addToast("Pilih layanan terlebih dahulu!", "error");
            return;
        }

        setSubmitting(true);
        addToast("Membuat tiket antrian...", "info");

        try {
            const response = await api.post("/queue", {
                customer_name: userData.customer_name,
                email: `${userData.customer_id}@pln.com`,
                customer_id: userData.customer_id,
                service_id: selectedService.id,
            });

            const q = response.data.queue;
            addToast("Tiket berhasil dibuat!", "success");
            setTimeout(() => navigate(`/waiting/${q.queue_number}`), 500);
        } catch (error) {
            addToast(
                error.response?.data?.message || "Gagal membuat tiket",
                "error"
            );
        } finally {
            setSubmitting(false);
        }
    };

    const serviceIcons = {
        "Informasi Layanan": "📋",
        "Komplain Pelanggan": "💬",
        P2TL: "⚡",
        "Pembayaran/Tagihan": "💳",
        Pengaduan: "📝",
        "Ganti Nama": "👤",
        "Loss Meter": "📊",
        Migrasi: "🔄",
        "Pasang Baru": "🏠",
        "Prabayar Pasca/Pasca Prabayar": "💰",
        "Tambah Daya": "⚡",
        Tunggakan: "📅",
    };

    const loket1Services = services.filter((s) => s.loket === "1");
    const loket2Services = services.filter((s) => s.loket === "2");

    return (
        <div style={styles.container}>
            <GlobalStyles />
            <SettingsBar />
            <OfflineIndicator />

            <div
                style={{
                    maxWidth: "1200px",
                    margin: "0 auto",
                    paddingTop: "80px",
                }}
            >
                {/* Header Card */}
                <div
                    style={{
                        ...styles.card,
                        maxWidth: "100%",
                        marginBottom: "2rem",
                        animation: "fadeIn 0.6s ease-out",
                    }}
                >
                    <PLNLogo size="normal" />
                    <h1 style={styles.pageTitle}>Pilih Layanan</h1>
                    <p
                        style={{
                            textAlign: "center",
                            color: isDark ? "#9ca3af" : "#6b7280",
                            fontSize: "1rem",
                            marginBottom: "1.5rem",
                        }}
                    >
                        Silakan pilih layanan yang Anda butuhkan
                    </p>

                    <div
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "12px",
                            padding: "12px 24px",
                            background:
                                "linear-gradient(135deg, #0f766e 0%, #059669 100%)",
                            borderRadius: "50px",
                            color: "white",
                            fontWeight: 600,
                            margin: "0 auto",
                            boxShadow: "0 8px 20px rgba(15, 118, 110, 0.3)",
                        }}
                    >
                        <span style={{ fontSize: "1.5rem" }}>👋</span>
                        Halo, {userData?.customer_name}!
                    </div>
                </div>

                {/* Services Grid */}
                <div
                    style={{
                        ...styles.card,
                        maxWidth: "100%",
                        animation: "fadeIn 0.8s ease-out",
                    }}
                >
                    {loading ? (
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns:
                                    "repeat(auto-fill, minmax(200px, 1fr))",
                                gap: "1.5rem",
                            }}
                        >
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <SkeletonCard key={i} isDark={isDark} />
                            ))}
                        </div>
                    ) : (
                        <>
                            {/* Loket 1 */}
                            {loket1Services.length > 0 && (
                                <div style={{ marginBottom: "3rem" }}>
                                    <div
                                        style={{
                                            display: "inline-block",
                                            background:
                                                "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                                            padding: "8px 20px",
                                            borderRadius: "50px",
                                            color: "white",
                                            fontSize: "0.95rem",
                                            fontWeight: 700,
                                            marginBottom: "1.5rem",
                                            boxShadow:
                                                "0 4px 15px rgba(59, 130, 246, 0.3)",
                                        }}
                                    >
                                        🏢 LOKET 1
                                    </div>
                                    <div
                                        style={{
                                            display: "grid",
                                            gridTemplateColumns:
                                                "repeat(auto-fill, minmax(200px, 1fr))",
                                            gap: "1.5rem",
                                        }}
                                    >
                                        {loket1Services.map((service) => {
                                            const isSelected =
                                                selectedService?.id ===
                                                service.id;
                                            const icon =
                                                serviceIcons[service.name] ||
                                                "📌";

                                            return (
                                                <div
                                                    key={service.id}
                                                    onClick={() =>
                                                        setSelectedService(
                                                            service
                                                        )
                                                    }
                                                    style={styles.serviceCard(
                                                        isSelected
                                                    )}
                                                    onMouseEnter={(e) => {
                                                        if (!isSelected) {
                                                            e.currentTarget.style.transform =
                                                                "translateY(-4px)";
                                                            e.currentTarget.style.boxShadow =
                                                                isDark
                                                                    ? "0 12px 30px rgba(0,0,0,0.4)"
                                                                    : "0 12px 30px rgba(0,0,0,0.15)";
                                                        }
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        if (!isSelected) {
                                                            e.currentTarget.style.transform =
                                                                "translateY(0)";
                                                            e.currentTarget.style.boxShadow =
                                                                isDark
                                                                    ? "0 4px 12px rgba(0,0,0,0.3)"
                                                                    : "0 4px 12px rgba(0,0,0,0.06)";
                                                        }
                                                    }}
                                                >
                                                    <div
                                                        style={{
                                                            fontSize: "3rem",
                                                            marginBottom:
                                                                "0.75rem",
                                                        }}
                                                    >
                                                        {icon}
                                                    </div>
                                                    <h3
                                                        style={{
                                                            fontSize: "1rem",
                                                            fontWeight: 700,
                                                            margin: 0,
                                                            lineHeight: 1.4,
                                                        }}
                                                    >
                                                        {service.name}
                                                    </h3>
                                                    {isSelected && (
                                                        <div
                                                            style={{
                                                                marginTop:
                                                                    "0.75rem",
                                                                fontSize:
                                                                    "0.85rem",
                                                                fontWeight: 600,
                                                            }}
                                                        >
                                                            ✓ Dipilih
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Loket 2 */}
                            {loket2Services.length > 0 && (
                                <div>
                                    <div
                                        style={{
                                            display: "inline-block",
                                            background:
                                                "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                                            padding: "8px 20px",
                                            borderRadius: "50px",
                                            color: "white",
                                            fontSize: "0.95rem",
                                            fontWeight: 700,
                                            marginBottom: "1.5rem",
                                            boxShadow:
                                                "0 4px 15px rgba(245, 158, 11, 0.3)",
                                        }}
                                    >
                                        🏢 LOKET 2
                                    </div>
                                    <div
                                        style={{
                                            display: "grid",
                                            gridTemplateColumns:
                                                "repeat(auto-fill, minmax(200px, 1fr))",
                                            gap: "1.5rem",
                                        }}
                                    >
                                        {loket2Services.map((service) => {
                                            const isSelected =
                                                selectedService?.id ===
                                                service.id;
                                            const icon =
                                                serviceIcons[service.name] ||
                                                "📌";

                                            return (
                                                <div
                                                    key={service.id}
                                                    onClick={() =>
                                                        setSelectedService(
                                                            service
                                                        )
                                                    }
                                                    style={styles.serviceCard(
                                                        isSelected
                                                    )}
                                                    onMouseEnter={(e) => {
                                                        if (!isSelected) {
                                                            e.currentTarget.style.transform =
                                                                "translateY(-4px)";
                                                        }
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        if (!isSelected) {
                                                            e.currentTarget.style.transform =
                                                                "translateY(0)";
                                                        }
                                                    }}
                                                >
                                                    <div
                                                        style={{
                                                            fontSize: "3rem",
                                                            marginBottom:
                                                                "0.75rem",
                                                        }}
                                                    >
                                                        {icon}
                                                    </div>
                                                    <h3
                                                        style={{
                                                            fontSize: "1rem",
                                                            fontWeight: 700,
                                                            margin: 0,
                                                            lineHeight: 1.4,
                                                        }}
                                                    >
                                                        {service.name}
                                                    </h3>
                                                    {isSelected && (
                                                        <div
                                                            style={{
                                                                marginTop:
                                                                    "0.75rem",
                                                                fontSize:
                                                                    "0.85rem",
                                                                fontWeight: 600,
                                                            }}
                                                        >
                                                            ✓ Dipilih
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Submit Button */}
                            <button
                                onClick={handleGetNumber}
                                disabled={submitting || !selectedService}
                                style={{
                                    ...styles.primaryBtn,
                                    marginTop: "2.5rem",
                                    fontSize: "1.2rem",
                                    padding: "1.3rem",
                                    opacity:
                                        submitting || !selectedService
                                            ? 0.5
                                            : 1,
                                    cursor:
                                        submitting || !selectedService
                                            ? "not-allowed"
                                            : "pointer",
                                }}
                                onMouseEnter={(e) => {
                                    if (!submitting && selectedService) {
                                        e.target.style.transform =
                                            "translateY(-3px)";
                                        e.target.style.boxShadow =
                                            "0 15px 35px rgba(15, 118, 110, 0.5)";
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.transform = "translateY(0)";
                                    e.target.style.boxShadow =
                                        "0 10px 25px rgba(15, 118, 110, 0.4)";
                                }}
                            >
                                {submitting ? (
                                    <LoadingSpinner />
                                ) : selectedService ? (
                                    "🎫 Dapatkan Nomor Antrian"
                                ) : (
                                    "📋 Pilih Layanan Terlebih Dahulu"
                                )}
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

function Waiting() {
    const navigate = useNavigate();
    const { addToast } = useToast();
    const { isDark } = useTheme();
    const { sizes, fontSize } = useFontSize();
    const styles = getStyles(isDark, sizes[fontSize]);
    const { queueNumber } = useParams();

    const [queueData, setQueueData] = useState(null);
    const [userData, setUserData] = useState(null);
    const [position, setPosition] = useState(0);
    const [loading, setLoading] = useState(true);

    const getStatusLabel = (status) => {
        if (status === "processing") return "Sedang Dipanggil";
        if (status === "completed") return "Selesai";
        if (status === "cancelled") return "Dibatalkan";
        return "Menunggu";
    };

    const getStatusColor = (status) => {
        if (status === "processing")
            return "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)";
        if (status === "completed")
            return "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)";
        if (status === "cancelled")
            return "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)";
        return "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)";
    };

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("userData"));
        if (user) setUserData(user);

        if (!queueNumber) return;

        const calcPosition = async (q) => {
            try {
                const waitingRes = await api.get(`/loket/${q.loket}/waiting`);
                const waitingList = waitingRes.data?.queues || [];

                const idx = waitingList.findIndex((item) => item.id === q.id);
                const waitingAhead = idx === -1 ? waitingList.length : idx;

                const currentRes = await api.get(`/loket/${q.loket}/current`);
                const current = currentRes.data?.queue;

                let totalAhead = waitingAhead;
                if (current && current.id !== q.id) {
                    totalAhead += 1;
                }

                setPosition(totalAhead);
            } catch (e) {
                console.error(e);
            }
        };

        const updateQueue = () => {
            api.get(`/queue/${queueNumber}`)
                .then((res) => {
                    const q = res.data?.queue;
                    if (!q) return;
                    setQueueData(q);
                    setLoading(false);

                    if (q.status === "completed") {
                        addToast(
                            "Layanan selesai! Silakan isi survey.",
                            "success"
                        );
                        setTimeout(
                            () => navigate(`/survey/${queueNumber}`),
                            1500
                        );
                    } else {
                        calcPosition(q);
                    }
                })
                .catch(console.error);
        };

        updateQueue();
        const interval = setInterval(updateQueue, 5000);
        return () => clearInterval(interval);
    }, [queueNumber]);

    if (loading || !queueData) {
        return (
            <div
                style={{
                    ...styles.container,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>
                        ⏳
                    </div>
                    <p
                        style={{
                            color: isDark ? "#9ca3af" : "#6b7280",
                            fontSize: "1.2rem",
                        }}
                    >
                        Memuat data antrian...
                    </p>
                </div>
            </div>
        );
    }

    const positionLabel =
        queueData.status === "processing"
            ? "Sedang Dipanggil!"
            : position === 0
            ? "Anda Berikutnya!"
            : `${position} Antrian Lagi`;

    return (
        <div style={styles.container}>
            <GlobalStyles />
            <SettingsBar />
            <OfflineIndicator />

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: "100vh",
                    padding: "20px",
                }}
            >
                <div
                    style={{
                        ...styles.card,
                        maxWidth: "600px",
                        animation: "fadeIn 0.6s ease-out",
                    }}
                >
                    {/* Status Badge */}
                    <div
                        style={{
                            display: "inline-block",
                            background: getStatusColor(queueData.status),
                            padding: "8px 20px",
                            borderRadius: "50px",
                            color: "white",
                            fontSize: "0.9rem",
                            fontWeight: 700,
                            marginBottom: "1.5rem",
                            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                        }}
                    >
                        {getStatusLabel(queueData.status)}
                    </div>

                    {/* Queue Number Display */}
                    <div
                        style={{
                            background:
                                "linear-gradient(135deg, #0f766e 0%, #059669 100%)",
                            padding: "3rem 2rem",
                            borderRadius: "20px",
                            textAlign: "center",
                            marginBottom: "2rem",
                            boxShadow: "0 15px 40px rgba(15, 118, 110, 0.4)",
                            position: "relative",
                            overflow: "hidden",
                        }}
                    >
                        <div
                            style={{
                                position: "absolute",
                                top: "-50px",
                                right: "-50px",
                                width: "200px",
                                height: "200px",
                                background: "rgba(255,255,255,0.1)",
                                borderRadius: "50%",
                            }}
                        ></div>

                        <p
                            style={{
                                color: "rgba(255,255,255,0.9)",
                                fontSize: "1rem",
                                margin: "0 0 10px",
                            }}
                        >
                            Nomor Antrian Anda
                        </p>
                        <p
                            style={{
                                color: "white",
                                fontSize: "5rem",
                                fontWeight: 900,
                                margin: "10px 0",
                                letterSpacing: "8px",
                                textShadow: "0 4px 20px rgba(0,0,0,0.3)",
                            }}
                        >
                            {queueData.queue_number}
                        </p>
                        <p
                            style={{
                                color: "rgba(255,255,255,0.95)",
                                fontSize: "1.2rem",
                                margin: "10px 0 0",
                                fontWeight: 600,
                            }}
                        >
                            {queueData.service?.name}
                        </p>
                    </div>

                    {/* Position Info */}
                    {queueData.status === "waiting" && (
                        <div
                            style={{
                                background: isDark
                                    ? "linear-gradient(135deg, #1f2937 0%, #111827 100%)"
                                    : "linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)",
                                padding: "2rem",
                                borderRadius: "16px",
                                marginBottom: "2rem",
                                textAlign: "center",
                                border: isDark
                                    ? "1px solid #374151"
                                    : "1px solid #e5e7eb",
                            }}
                        >
                            <div
                                style={{
                                    fontSize: "3rem",
                                    marginBottom: "0.5rem",
                                }}
                            >
                                ⏰
                            </div>
                            <h3
                                style={{
                                    fontSize: "1.8rem",
                                    fontWeight: 800,
                                    color: "#f59e0b",
                                    margin: "0 0 0.5rem",
                                }}
                            >
                                {positionLabel}
                            </h3>
                            <p
                                style={{
                                    color: isDark ? "#9ca3af" : "#6b7280",
                                    fontSize: "0.95rem",
                                    margin: 0,
                                }}
                            >
                                {position === 0
                                    ? "Bersiaplah untuk dipanggil"
                                    : "Mohon tunggu giliran Anda"}
                            </p>
                        </div>
                    )}

                    {/* Customer Info */}
                    <div
                        style={{
                            background: isDark
                                ? "linear-gradient(135deg, #1f2937 0%, #111827 100%)"
                                : "linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)",
                            padding: "1.5rem",
                            borderRadius: "16px",
                            marginBottom: "2rem",
                            border: isDark
                                ? "1px solid #374151"
                                : "1px solid #e5e7eb",
                        }}
                    >
                        <h4
                            style={{
                                fontSize: "1.1rem",
                                fontWeight: 700,
                                color: isDark ? "#fff" : "#1f2937",
                                marginBottom: "1rem",
                            }}
                        >
                            📋 Informasi Pelanggan
                        </h4>
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: "1rem",
                            }}
                        >
                            <div>
                                <p
                                    style={{
                                        fontSize: "0.85rem",
                                        color: isDark ? "#9ca3af" : "#6b7280",
                                        margin: "0 0 0.25rem",
                                    }}
                                >
                                    Nama:
                                </p>
                                <p
                                    style={{
                                        fontSize: "1rem",
                                        fontWeight: 700,
                                        color: isDark ? "#fff" : "#1f2937",
                                        margin: 0,
                                    }}
                                >
                                    {queueData.customer_name}
                                </p>
                            </div>
                            <div>
                                <p
                                    style={{
                                        fontSize: "0.85rem",
                                        color: isDark ? "#9ca3af" : "#6b7280",
                                        margin: "0 0 0.25rem",
                                    }}
                                >
                                    ID Pelanggan:
                                </p>
                                <p
                                    style={{
                                        fontSize: "1rem",
                                        fontWeight: 700,
                                        color: isDark ? "#fff" : "#1f2937",
                                        margin: 0,
                                    }}
                                >
                                    {queueData.customer_id}
                                </p>
                            </div>
                            <div>
                                <p
                                    style={{
                                        fontSize: "0.85rem",
                                        color: isDark ? "#9ca3af" : "#6b7280",
                                        margin: "0 0 0.25rem",
                                    }}
                                >
                                    Loket:
                                </p>
                                <p
                                    style={{
                                        fontSize: "1rem",
                                        fontWeight: 700,
                                        color: isDark ? "#fff" : "#1f2937",
                                        margin: 0,
                                    }}
                                >
                                    Loket {queueData.loket}
                                </p>
                            </div>
                            <div>
                                <p
                                    style={{
                                        fontSize: "0.85rem",
                                        color: isDark ? "#9ca3af" : "#6b7280",
                                        margin: "0 0 0.25rem",
                                    }}
                                >
                                    Waktu Daftar:
                                </p>
                                <p
                                    style={{
                                        fontSize: "1rem",
                                        fontWeight: 700,
                                        color: isDark ? "#fff" : "#1f2937",
                                        margin: 0,
                                    }}
                                >
                                    {new Date(
                                        queueData.created_at
                                    ).toLocaleTimeString("id-ID", {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div style={{ display: "flex", gap: "1rem" }}>
                        <button
                            onClick={() => {
                                const text = `*Tiket Antrian PLN*\n\nNomor: *${queueData.queue_number}*\nLoket: ${queueData.loket}\nLayanan: ${queueData.service?.name}\n\nMohon menunggu panggilan.`;
                                window.open(
                                    `https://wa.me/?text=${encodeURIComponent(
                                        text
                                    )}`,
                                    "_blank"
                                );
                            }}
                            style={{
                                flex: 1,
                                padding: "1rem",
                                background:
                                    "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                                color: "white",
                                border: "none",
                                borderRadius: "12px",
                                fontSize: "1rem",
                                fontWeight: 700,
                                cursor: "pointer",
                                boxShadow: "0 4px 15px rgba(34, 197, 94, 0.3)",
                                transition: "all 0.2s",
                            }}
                            onMouseEnter={(e) =>
                                (e.target.style.transform = "translateY(-2px)")
                            }
                            onMouseLeave={(e) =>
                                (e.target.style.transform = "translateY(0)")
                            }
                        >
                            📤 Bagikan
                        </button>
                        <button
                            onClick={() => navigate("/dashboard")}
                            style={{
                                flex: 1,
                                padding: "1rem",
                                background: isDark ? "#374151" : "#f3f4f6",
                                color: isDark ? "#fff" : "#1f2937",
                                border: "none",
                                borderRadius: "12px",
                                fontSize: "1rem",
                                fontWeight: 700,
                                cursor: "pointer",
                                transition: "all 0.2s",
                            }}
                            onMouseEnter={(e) =>
                                (e.target.style.transform = "translateY(-2px)")
                            }
                            onMouseLeave={(e) =>
                                (e.target.style.transform = "translateY(0)")
                            }
                        >
                            🏠 Kembali
                        </button>
                    </div>

                    <p
                        style={{
                            textAlign: "center",
                            marginTop: "1.5rem",
                            fontSize: "0.85rem",
                            color: isDark ? "#9ca3af" : "#6b7280",
                        }}
                    >
                        💡 Halaman ini akan otomatis refresh setiap 5 detik
                    </p>
                </div>
            </div>
        </div>
    );
}

function Survey() {
    const navigate = useNavigate();
    const { addToast } = useToast();
    const { isDark } = useTheme();
    const { sizes, fontSize } = useFontSize();
    const styles = getStyles(isDark, sizes[fontSize]);
    const { queueNumber } = useParams();

    const [rating, setRating] = useState(0);
    const [review, setReview] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [queueData, setQueueData] = useState(null);

    useEffect(() => {
        if (queueNumber) {
            api.get(`/queue/${queueNumber}`)
                .then((res) => setQueueData(res.data?.queue))
                .catch(console.error);
        }
    }, [queueNumber]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (rating === 0) {
            addToast("Pilih rating terlebih dahulu", "error");
            return;
        }

        setSubmitting(true);

        try {
            await api.post(`/queue/${queueNumber}/review`, {
                rating,
                review,
            });

            addToast("Terima kasih atas feedback Anda!", "success");
            setTimeout(() => navigate("/"), 1500);
        } catch (error) {
            addToast("Gagal mengirim survey", "error");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div style={styles.container}>
            <GlobalStyles />
            <SettingsBar />

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: "100vh",
                }}
            >
                <div
                    style={{
                        ...styles.card,
                        maxWidth: "550px",
                        animation: "fadeIn 0.6s ease-out",
                    }}
                >
                    <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>
                            ✅
                        </div>
                        <h1
                            style={{
                                ...styles.pageTitle,
                                marginBottom: "0.5rem",
                            }}
                        >
                            Layanan Selesai!
                        </h1>
                        <p
                            style={{
                                color: isDark ? "#9ca3af" : "#6b7280",
                                fontSize: "1rem",
                            }}
                        >
                            Terima kasih telah menggunakan layanan kami
                        </p>
                    </div>

                    {queueData && (
                        <div
                            style={{
                                background: isDark
                                    ? "linear-gradient(135deg, #1f2937 0%, #111827 100%)"
                                    : "linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)",
                                padding: "1.5rem",
                                borderRadius: "16px",
                                marginBottom: "2rem",
                                border: isDark
                                    ? "1px solid #374151"
                                    : "1px solid #e5e7eb",
                                textAlign: "center",
                            }}
                        >
                            <p
                                style={{
                                    color: isDark ? "#9ca3af" : "#6b7280",
                                    fontSize: "0.9rem",
                                    margin: "0 0 0.5rem",
                                }}
                            >
                                Nomor Antrian
                            </p>
                            <p
                                style={{
                                    fontSize: "2.5rem",
                                    fontWeight: 900,
                                    color: "#0f766e",
                                    margin: 0,
                                }}
                            >
                                {queueData.queue_number}
                            </p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: "2rem" }}>
                            <label
                                style={{
                                    ...styles.formLabel,
                                    textAlign: "center",
                                    display: "block",
                                    marginBottom: "1rem",
                                    fontSize: "1.1rem",
                                }}
                            >
                                ⭐ Bagaimana pelayanan kami?
                            </label>
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "center",
                                    gap: "15px",
                                }}
                            >
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => setRating(star)}
                                        style={{
                                            width: "60px",
                                            height: "60px",
                                            border: "none",
                                            background:
                                                rating >= star
                                                    ? "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)"
                                                    : isDark
                                                    ? "#374151"
                                                    : "#e5e7eb",
                                            borderRadius: "12px",
                                            cursor: "pointer",
                                            fontSize: "2rem",
                                            transition:
                                                "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                            boxShadow:
                                                rating >= star
                                                    ? "0 8px 20px rgba(251, 191, 36, 0.4)"
                                                    : "none",
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.transform =
                                                "scale(1.15) rotate(10deg)";
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.transform =
                                                "scale(1) rotate(0deg)";
                                        }}
                                    >
                                        ⭐
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div style={{ marginBottom: "2rem" }}>
                            <label style={styles.formLabel}>
                                💬 Kritik & Saran (Opsional)
                            </label>
                            <textarea
                                value={review}
                                onChange={(e) => setReview(e.target.value)}
                                placeholder="Bagikan pengalaman Anda..."
                                rows="5"
                                style={{
                                    ...styles.formInput,
                                    resize: "vertical",
                                    fontFamily: "inherit",
                                }}
                                onFocus={(e) =>
                                    (e.target.style.borderColor = "#0f766e")
                                }
                                onBlur={(e) =>
                                    (e.target.style.borderColor = isDark
                                        ? "#374151"
                                        : "#e5e7eb")
                                }
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={submitting || rating === 0}
                            style={{
                                ...styles.primaryBtn,
                                opacity: submitting || rating === 0 ? 0.5 : 1,
                                cursor:
                                    submitting || rating === 0
                                        ? "not-allowed"
                                        : "pointer",
                            }}
                            onMouseEnter={(e) => {
                                if (!submitting && rating > 0) {
                                    e.target.style.transform =
                                        "translateY(-2px)";
                                }
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.transform = "translateY(0)";
                            }}
                        >
                            {submitting ? (
                                <LoadingSpinner />
                            ) : (
                                "📤 Kirim Survey"
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            style={{
                                width: "100%",
                                padding: "1rem",
                                background: "transparent",
                                color: isDark ? "#9ca3af" : "#6b7280",
                                border: "none",
                                borderRadius: "12px",
                                fontSize: "1rem",
                                fontWeight: 600,
                                cursor: "pointer",
                                marginTop: "1rem",
                                transition: "all 0.2s",
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = isDark
                                    ? "#374151"
                                    : "#f3f4f6";
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = "transparent";
                            }}
                        >
                            Lewati Survey
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

// ========== APP ROUTER ==========
function App() {
    return (
        <ThemeProvider>
            <FontSizeProvider>
                <ToastProvider>
                    <BrowserRouter>
                        <Routes>
                            <Route path="/" element={<LoginUser />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route
                                path="/waiting/:queueNumber"
                                element={<Waiting />}
                            />
                            <Route
                                path="/survey/:queueNumber"
                                element={<Survey />}
                            />
                        </Routes>
                    </BrowserRouter>
                </ToastProvider>
            </FontSizeProvider>
        </ThemeProvider>
    );
}

// ========== RENDER ==========
const root = ReactDOM.createRoot(document.getElementById("app"));
root.render(<App />);
