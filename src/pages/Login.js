import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import Logo from '../components/Logo';

const Login = () => {
    const history = useHistory();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        try {
            await signInWithEmailAndPassword(auth, email, password);
            history.push('/allProducts');
        } catch (error) {
            const code = error?.code;
            if (['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found'].includes(code)) {
                setErrorMessage('Incorrect email or password.');
            } else if (code === 'auth/invalid-email') {
                setErrorMessage('Invalid email address.');
            } else if (code === 'auth/too-many-requests') {
                setErrorMessage('Too many attempts. Please try again later.');
            } else {
                setErrorMessage('Unable to sign in. Check your connection.');
            }
        }
    };

    return (
        <main className="login-page">
            <Logo />
            <section className="login-card">
                <span className="login-eyebrow">ONLINE STORE</span>
                <h1 className="login-title">Welcome back</h1>
                <p className="login-description">Sign in to explore the store.</p>
                <form className="login-form" onSubmit={handleSubmit}>
                    {errorMessage && <p className="login-error" role="alert">{errorMessage}</p>}
                    <label className="login-label" htmlFor="login-email">Email address</label>
                    <input
                        className="login-input"
                        id="login-email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <label className="login-label" htmlFor="login-password">Password</label>
                    <input
                        className="login-input"
                        id="login-password"
                        type="password"
                        placeholder="Your password"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button className="login-submit" type="submit">Sign in</button>
                </form>
                <p className="login-footer">
                    Don't have an account yet?
                    <button className="login-link" type="button" onClick={() => history.push('/register')}>
                        Create an account
                    </button>
                </p>
            </section>
        </main>
    )
}
export default Login;
