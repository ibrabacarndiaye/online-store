import React, {useState} from 'react';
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
                setErrorMessage('Adresse e-mail ou mot de passe incorrect.');
            } else if (code === 'auth/invalid-email') {
                setErrorMessage('Adresse e-mail invalide.');
            } else if (code === 'auth/too-many-requests') {
                setErrorMessage('Trop de tentatives. Réessayez plus tard.');
            } else {
                setErrorMessage('Impossible de se connecter. Vérifiez votre connexion.');
            }
        }
    };

    return (
        <main className="login-page">
            <Logo />
            <section className="login-card">                
                <span className="login-eyebrow">ONLINE STORE</span>
                <h1 className="login-title">Content de vous revoir</h1>
                <p className="login-description">Connectez-vous pour découvrir la boutique.</p>
                <form className="login-form" onSubmit={handleSubmit}>
                    {errorMessage && <p className="login-error" role="alert">{errorMessage}</p>}
                    <label className="login-label" htmlFor="login-email">Adresse e-mail</label>
                    <input
                        className="login-input"
                        id="login-email"
                        type="email"
                        placeholder="vous@exemple.com"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <label className="login-label" htmlFor="login-password">Mot de passe</label>
                    <input
                        className="login-input"
                        id="login-password"
                        type="password"
                        placeholder="Votre mot de passe"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button className="login-submit" type="submit">Se connecter</button>
                </form>
                <p className="login-footer">
                    Pas encore de compte ?
                    <button className="login-link" type="button" onClick={() => history.push('/register')}>
                        Créer un compte
                    </button>
                </p>
            </section>
        </main>
    )
}
export default Login;