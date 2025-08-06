import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Home.css';

function Home({ isLoggedIn }) {
    const navigate = useNavigate();

    return (
        <div className="home-container">
            
            {!isLoggedIn ? (
                <>
                    <div className="home-hero">
                        <div>
                            <h1 className="home-title">Todo App</h1>
                            <p className="home-subtitle">
                                Simple, fast and secure task manager — keep your day organised.
                            </p>

                            <div className="home-ctas">
                                <button className="btn-primary" onClick={() => navigate('/register')}>
                                    Create account
                                </button>
                                <button className="btn-secondary" onClick={() => navigate('/login')}>
                                    Login
                                </button>
                            </div>
                        </div>

                        <div className="home-illustration" aria-hidden="true">
                            
                            <svg width="220" height="140" viewBox="0 0 220 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="0" y="0" width="220" height="140" rx="10" fill="#eef7fb" />
                                <g transform="translate(16,18)" fill="none" stroke="#00a7c4" strokeWidth="2">
                                    <rect x="0" y="0" width="188" height="104" rx="6" strokeOpacity="0.15" />
                                    <line x1="8" y1="18" x2="180" y2="18" strokeOpacity="0.2" />
                                    <circle cx="12" cy="12" r="3" fill="#00a7c4" stroke="none" />
                                    <rect x="12" y="30" width="150" height="10" rx="4" fill="#00a7c4" opacity="0.12" />
                                    <rect x="12" y="46" width="100" height="10" rx="4" fill="#00a7c4" opacity="0.12" />
                                    <rect x="12" y="62" width="170" height="10" rx="4" fill="#00a7c4" opacity="0.12" />
                                </g>
                            </svg>
                        </div>
                    </div>

                    <div className="home-info">
                        <h3 className="home-info-title">What you can do</h3>

                        <ul className="home-features">
                            <li>Create, edit & delete tasks</li>
                            <li>Mark tasks as completed</li>
                            <li>User accounts with secure login</li>
                            <li>Works locally on your machine (and ready for deployment)</li>
                        </ul>

                        <footer className="home-footer-note">
                            <p>
                                Use the <strong>Register</strong> button to create a new account, then start adding tasks right away.
                            </p>
                        </footer>
                    </div>
                </>
            ) : (
                
                <div className="home-loggedin">
                    <p className="home-loggedin-text">
                        Ready to be productive today? Let's get your tasks done.
                    </p>

                    <div className="home-loggedin-actions">
                        <button className="btn-primary" onClick={() => navigate('/tasks')}>
                            Go to Tasks
                        </button>
                    </div>

                    <div className="home-loggedin-note">
                        <p>
                            Keep going! Your next task is just one click away.
                        </p>
                    </div>
                </div>

            )}
        </div>
    );
}

export default Home;
