import React, { useState } from 'react';
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from 'react-router-dom';

import styles from './Login.module.css';

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);

        const auth = getAuth();

        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user;

                console.log("Usuario logueado:", user);

                // alert("¡Inicio de sesión exitoso!");
                navigate('/');
            })
            .catch((error) => {
                console.error("Error en el login:", error.code, error.message);

                alert("No se pudo iniciar sesión. Verificá el correo electrónico y la contraseña.");
            })
            .finally(() => {
                setLoading(false);
            });
    };

    return (
        <div className={styles.loginContainer}>
            <div className={styles.loginCard}>

                <p>¿No tenés una cuenta? <Link to="/registro">Registrate aquí</Link></p>

                <div className={styles.loginIcon}>
                    <i className="bi bi-person-circle"></i>
                </div>

                <h2>Bienvenido</h2>
                <p className={styles.loginSubtitulo}>
                    Ingresá a tu cuenta de La Pulpería
                </p>


                <div className={styles.loginSeparador}></div>

                <form onSubmit={handleLogin}>

                    <div className={styles.loginInputGroup}>
                        <label htmlFor="email">Correo electrónico</label>
                        <div className={styles.loginInputWrapper}>
                            <i className="bi bi-envelope"></i>
                            <input
                                id="email"
                                type="email"
                                placeholder="Ingresá tu correo"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className={styles.loginInputGroup}>
                        <label htmlFor="password">Contraseña</label>
                        <div className={styles.loginInputWrapper}>
                            <i className="bi bi-lock"></i>
                            <input
                                id="password"
                                type="password"
                                placeholder="Ingresá tu contraseña"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className={styles.loginButton}
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2"></span>
                                Ingresando...
                            </>
                        ) : (
                            <>
                                <i className="bi bi-box-arrow-in-right"></i>
                                Ingresar
                            </>
                        )}
                    </button>

                </form>

            </div>
        </div>
    );
};

export default Login;
