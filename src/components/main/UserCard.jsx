import React from 'react';
import { Link } from 'react-router';

const UserCard = ({ user }) => {
    const { name, email, id} = user;
    const styles = {
        userCard: {
            border: '1px solid #ddd',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            overflow: 'hidden',
            maxWidth: '300px',
            backgroundColor: '#fff'
        },
        cardHeader: {
            padding: '16px',
            backgroundColor: '#f5f5f5',
            textAlign: 'center'
        },
        cardAvatar: {
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            objectFit: 'cover'
        },
        cardBody: {
            padding: '16px'
        },
        cardTitle: {
            margin: '0 0 8px 0',
            fontSize: '20px',
            fontWeight: 'bold',
            color: "#2c2c2c"
        },
        cardDescription: {
            margin: '0 0 8px 0',
            color: '#2c2c2c',
            fontSize: '14px',
            fontWeight: '500'
        },
        cardText: {
            margin: '0',
            color: '#2c2c2c',
            fontSize: '13px',
            lineHeight: '1.5'
        },
        cardFooter: {
            padding: '16px',
            borderTop: '1px solid #eee',
            textAlign: 'center'
        },
        cardBtn: {
            padding: '8px 16px',
            backgroundColor: '#007bff',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500'
        }
    };

    return (
        <div style={styles.userCard}>
            <div style={styles.cardHeader}>
                <img src="https://via.placeholder.com/80" alt="User" style={styles.cardAvatar} />
            </div>
            <div style={styles.cardBody}>
                <h2 style={styles.cardTitle}>{id}</h2>
                <h2 style={styles.cardTitle}>{name}</h2>
                <p style={styles.cardDescription}>{email}</p>
                <p style={styles.cardText}>Passionate about creating beautiful and functional web applications.</p>
            </div>
            <div style={styles.cardFooter}>
                <Link to={`/getsingleuser/${id}`}>
                <button style={styles.cardBtn}>View Profile</button>
                </Link>
            </div>
        </div>
    );
};

export default UserCard;