import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function QueueForm() {
    const [loket, setLoket] = useState('');
    const [services, setServices] = useState([]);
    const [formData, setFormData] = useState({
        customer_name: '',
        email: '',
        service_id: ''
    });

    useEffect(() => {
        if (loket) {
            api.get(`/services/loket/${loket}`)
                .then(res => setServices(res.data))
                .catch(err => console.error(err));
        }
    }, [loket]);

    const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
        const response = await api.post('/queue', formData);
        const queueNumber = response.data.queue.queue_number;
        window.location.href = `/waiting/${queueNumber}`;
        
    } catch (error) {
        alert('Error: ' + (error.response?.data?.message || 'Gagal'));
    }
};


    return (
        <div style={{minHeight: '100vh', backgroundColor: '#f3f4f6', padding: '40px 20px'}}>
            <div style={{maxWidth: '600px', margin: '0 auto', backgroundColor: 'white', padding: '30px', borderRadius: '8px'}}>
                <h1 style={{fontSize: '2rem', marginBottom: '20px'}}>Form Ambil Nomor Antrean</h1>
                
                <form onSubmit={handleSubmit}>
                    <div style={{marginBottom: '20px'}}>
                        <label style={{display: 'block', marginBottom: '8px', fontWeight: 'bold'}}>Pilih Loket</label>
                        <select 
                            value={loket} 
                            onChange={(e) => setLoket(e.target.value)}
                            required
                            style={{width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc'}}
                        >
                            <option value="">-- Pilih --</option>
                            <option value="1">Loket 1</option>
                            <option value="2">Loket 2</option>
                        </select>
                    </div>

                    {loket && (
                        <div style={{marginBottom: '20px'}}>
                            <label style={{display: 'block', marginBottom: '8px', fontWeight: 'bold'}}>Layanan</label>
                            <select 
                                value={formData.service_id} 
                                onChange={(e) => setFormData({...formData, service_id: e.target.value})}
                                required
                                style={{width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc'}}
                            >
                                <option value="">-- Pilih Layanan --</option>
                                {services.map(s => (
                                    <option key={s.id} value={s.id}>{s.name}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div style={{marginBottom: '20px'}}>
                        <label style={{display: 'block', marginBottom: '8px', fontWeight: 'bold'}}>Nama</label>
                        <input 
                            type="text" 
                            value={formData.customer_name}
                            onChange={(e) => setFormData({...formData, customer_name: e.target.value})}
                            required
                            style={{width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc'}}
                        />
                    </div>

                    <div style={{marginBottom: '20px'}}>
                        <label style={{display: 'block', marginBottom: '8px', fontWeight: 'bold'}}>Email</label>
                        <input 
                            type="email" 
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            required
                            style={{width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc'}}
                        />
                    </div>

                    <button 
                        type="submit" 
                        style={{
                            width: '100%',
                            padding: '15px',
                            backgroundColor: '#1e40af',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            marginBottom: '10px'
                        }}
                    >
                        Ambil Nomor
                    </button>

                    <Link to="/">
                        <button type="button" style={{
                            width: '100%',
                            padding: '10px',
                            backgroundColor: '#6b7280',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px'
                        }}>
                            Kembali
                        </button>
                    </Link>
                </form>
            </div>
        </div>
    );
}
