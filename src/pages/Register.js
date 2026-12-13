import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { useHistory } from 'react-router-dom';
import Logo from '../components/Logo';

const Register = () => {
    const history = useHistory();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            history.push('/allProducts');
        } catch (error) {
            const code = error?.code;
            if (code === 'auth/email-already-in-use') {
                setErrorMessage('This email address is already in use.');
            } else if (code === 'auth/invalid-email') {
                setErrorMessage('Invalid email address.');
            } else if (code === 'auth/weak-password') {
                setErrorMessage('Password must be at least 6 characters long.');
            } else {
                setErrorMessage('Unable to create the account. Check your connection.');
            }
        }
    };

    return (
        <main className="register-page">
            <Logo />
            <section className="register-card">
                <span className="register-eyebrow">ONLINE STORE</span>
                <h1 className="register-title">Create an account</h1>
                <p className="register-description">Create an account to access your customer area and enjoy our services.</p>
                <form className="register-form" onSubmit={handleSubmit}>
                    {errorMessage && <p className="register-error" role="alert">{errorMessage}</p>}
                    <label className="register-label" htmlFor="register-email">Email address</label>
                    <input
                        className="register-input"
                        id="register-email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <label className="register-label" htmlFor="register-password">Password</label>
                    <input
                        className="register-input"
                        id="register-password"
                        type="password"
                        placeholder="Choose a password"
                        autoComplete="new-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button className="register-submit" type="submit">Create my account</button>
                </form>
                <p className="register-footer">
                    Already registered?
                    <button className="register-link" type="button" onClick={() => history.push('/')}>
                        Sign in
                    </button>
                </p>
            </section>
        </main>
    )
}
export default Register;
