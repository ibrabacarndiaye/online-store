import React, {useState} from 'react';
import {createUserWithEmailAndPassword} from 'firebase/auth';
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
                setErrorMessage('Cette adresse e-mail est déjà utilisée.');
            } else if (code === 'auth/invalid-email') {
                setErrorMessage('Adresse e-mail invalide.');
            } else if (code === 'auth/weak-password') {
                setErrorMessage('Le mot de passe doit contenir au moins 6 caractères.');
            } else {
                setErrorMessage('Impossible de créer le compte. Vérifiez votre connexion.');
            }
        }
    };

    return (
        <main className="register-page">
            <Logo />
            <section className="register-card">                
                <span className="register-eyebrow">ONLINE STORE</span>
                <h1 className="register-title">Créer un compte</h1>
                <p className="register-description">Créer un compte pour accéder à votre espace client et profiter de nos services.</p>
                <form className="register-form" onSubmit={handleSubmit}>
                    {errorMessage && <p className="register-error" role="alert">{errorMessage}</p>}
                    <label className="register-label" htmlFor="register-email">Adresse e-mail</label>
                    <input
                        className="register-input"
                        id="register-email"
                        type="email"
                        placeholder="vous@exemple.com"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <label className="register-label" htmlFor="register-password">Mot de passe</label>
                    <input
                        className="register-input"
                        id="register-password"
                        type="password"
                        placeholder="Choisissez un mot de passe"
                        autoComplete="new-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button className="register-submit" type="submit">Créer mon compte</button>
                </form>
                <p className="register-footer">
                    Déjà inscrit ?
                    <button className="register-link" type="button" onClick={() => history.push('/')}>
                        Se connecter
                    </button>
                </p>
            </section>
        </main>
    )
}
export default Register;