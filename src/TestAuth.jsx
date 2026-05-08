
import React, { useContext } from 'react';
import { AuthContext } from './Providers/AuthProvider';

const TestAuth = () => {
    const { user, loading } = useContext(AuthContext);
    return (
        <div style={{ padding: 50 }}>
            <h1>Auth Test</h1>
            <p>Loading: {loading ? 'True' : 'False'}</p>
            <p>User: {user ? user.email : 'No User'}</p>
        </div>
    );
};

export default TestAuth;
