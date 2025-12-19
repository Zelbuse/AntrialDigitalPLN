import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#f3f4f6',
            padding: '20px'
        }}>
            <div style={{
                textAlign: 'center',
                maxWidth: '600px'
            }}>
                <h1 style={{
                    fontSize: '3rem',
                    fontWeight: 'bold',
                    color: '#1e40af',
                    marginBottom: '1rem'
                }}>
                    PLN Queue System
                </h1>
                <p style={{
                    fontSize: '1.2rem',
                    color: '#6b7280',
                    marginBottom: '2rem'
                }}>
                    Sistem Antrean Digital PLN ULP Rivai
                </p>
                <Link to="/ambil-nomor">
                    <button style={{
                        backgroundColor: '#1e40af',
                        color: 'white',
                        padding: '15px 40px',
                        fontSize: '1.1rem',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer'
                    }}>
                        Ambil Nomor Antrean
                    </button>
                </Link>
            </div>
        </div>
    );
}
