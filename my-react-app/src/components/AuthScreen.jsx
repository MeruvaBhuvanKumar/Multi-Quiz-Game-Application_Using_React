import React, { useState } from 'react';

const AuthScreen = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [form, setForm] = useState({
        username: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');

    // Get stored users or initialize empty array
    const getStoredUsers = () => {
        try {
            const users = localStorage.getItem('quiz_users');
            return users ? JSON.parse(users) : [];
        } catch (e) {
            return [];
        }
    };

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        const users = getStoredUsers();
        const user = users.find(u => 
            u.username === form.username && 
            u.password === form.password
        );

        if (user) {
            // Store current user
            localStorage.setItem('quiz_current_user', JSON.stringify({
                username: user.username,
                id: user.id
            }));
            window.location.reload(); // Refresh to update auth state
        } else {
            setError('Invalid username or password');
        }
    };

    const handleSignup = (e) => {
        e.preventDefault();
        setError('');

        if (!form.username.trim() || !form.password.trim()) {
            setError('Please fill in all fields');
            return;
        }

        if (form.password !== form.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        const users = getStoredUsers();
        if (users.some(u => u.username === form.username)) {
            setError('Username already exists');
            return;
        }

        // Add new user
        const newUser = {
            id: Date.now(),
            username: form.username.trim(),
            password: form.password
        };

        users.push(newUser);
        localStorage.setItem('quiz_users', JSON.stringify(users));

        // Auto login after signup
        localStorage.setItem('quiz_current_user', JSON.stringify({
            username: newUser.username,
            id: newUser.id
        }));
        
        window.location.reload(); // Refresh to update auth state
    };

    return (
        <div className="auth-screen screen active">
            <div className="auth-container">
                <div className="auth-header">
                    <i className="fas fa-brain"></i>
                    <h1>Multi Quiz Gaming</h1>
                    <p>Test your knowledge across multiple categories!</p>
                </div>

                <div className="auth-tabs">
                    <button 
                        className={`auth-tab ${isLogin ? 'active' : ''}`}
                        onClick={() => setIsLogin(true)}
                    >
                        Login
                    </button>
                    <button 
                        className={`auth-tab ${!isLogin ? 'active' : ''}`}
                        onClick={() => setIsLogin(false)}
                    >
                        Sign Up
                    </button>
                </div>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={isLogin ? handleLogin : handleSignup}>
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            value={form.username}
                            onChange={(e) => setForm({ ...form, username: e.target.value })}
                            placeholder="Enter your username"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            placeholder="Enter your password"
                        />
                    </div>

                    {!isLogin && (
                        <div className="form-group">
                            <label htmlFor="confirmPassword">Confirm Password</label>
                            <input
                                type="password"
                                id="confirmPassword"
                                value={form.confirmPassword}
                                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                                placeholder="Confirm your password"
                            />
                        </div>
                    )}

                    <button type="submit" className="action-btn primary">
                        {isLogin ? 'Login' : 'Sign Up'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AuthScreen;