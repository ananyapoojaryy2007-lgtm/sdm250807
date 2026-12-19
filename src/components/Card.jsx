
import React from 'react'
import axios from 'axios'

export default function Card({ image, name, price, pid }) {

    const stl = {
        backgroundColor: '#ffffff',
        color: '#1e293b',
        width: '240px',
        minHeight: '350px',
        border: '1px solid #e2e8f0',
        borderRadius: '15px',
        overflow: 'hidden',
        boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
        transition: '0.3s',
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif'
    }

    const handleDelete = async (idd) => {
        try {
            const del = await axios.delete(`http://localhost:5000/api/delete/${idd}`)
            console.log(del)
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div style={stl}>

            {/* Product Image */}
            <div style={{
                width: '100%',
                height: '220px',
                backgroundColor: '#f1f5f9',
                overflow: 'hidden'
            }}>
                <img
                    src={image}
                    alt={name}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                />
            </div>

            {/* Product Details */}
            <div style={{
                padding: '15px'
            }}>

                <h2 style={{
                    fontSize: '19px',
                    margin: '5px 0 10px',
                    color: '#1e293b',
                    fontWeight: '600',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                }}>
                    {name}
                </h2>

                <h3 style={{
                    fontSize: '20px',
                    color: '#2563eb',
                    margin: '10px 0 15px',
                    fontWeight: 'bold'
                }}>
                    ₹ {price}
                </h3>

                <button
                    onClick={() => handleDelete(pid)}
                    style={{
                        width: '100%',
                        padding: '11px',
                        backgroundColor: '#ef4444',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        transition: '0.3s'
                    }}
                >
                    🗑 Delete Product
                </button>

            </div>
        </div>
    )
}

