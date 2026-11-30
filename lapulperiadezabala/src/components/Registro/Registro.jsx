
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/authContext';

import styles from './Registro.module.css';

const Registro = () => {

    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const { signup } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError(null);
        setLoading(true);

        try {

            await signup(email, password, nombre);

            alert('¡Usuario registrado exitosamente!');
            navigate('/');

        } catch (error) {

            if (error.code === 'auth/email-already-in-use') {

                const quiereLoguearse = window.confirm(
                    'Este correo electrónico ya está registrado. ¿Desea intentar iniciar sesión?'
                );

                if (quiereLoguearse) {
                    navigate('/login');
                } else {
                    navigate('/');
                }

            } else if (error.code === 'auth/weak-password') {

                setError('La contraseña debe tener al menos 6 caracteres.');

            } else if (error.code === 'auth/invalid-email') {

                setError('El correo electrónico ingresado no es válido.');

            } else {

                setError(
                    'Ocurrió un error al registrar el usuario. Verifique los datos e intente nuevamente.'
                );
            }

            console.error(
                'Error en el registro:',
                error.code,
                error.message
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.registroContainer}>
            <div className={styles.registroCard}>

                <div className={styles.registroIcon}>
                    <i className="bi bi-person-plus-fill"></i>
                </div>

                <h3>Crear una nueva cuenta</h3>

                <p className={styles.registroSubtitulo}>
                    Registrate para disfrutar de La Pulpería
                </p>

                <div className={styles.registroSeparador}></div>

                <form onSubmit={handleSubmit}>

                    <div className={styles.registroInputGroup}>
                        <label htmlFor="nombre">
                            Nombre y apellido
                        </label>

                        <div className={styles.registroInputWrapper}>
                            <i className="bi bi-person"></i>

                            <input
                                id="nombre"
                                type="text"
                                placeholder="Ingresá tu nombre"
                                value={nombre}
                                onChange={(e) => setNombre(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className={styles.registroInputGroup}>
                        <label htmlFor="email">
                            Correo electrónico
                        </label>

                        <div className={styles.registroInputWrapper}>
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

                    <div className={styles.registroInputGroup}>
                        <label htmlFor="password">
                            Contraseña
                        </label>

                        <div className={styles.registroInputWrapper}>
                            <i className="bi bi-lock"></i>

                            <input
                                id="password"
                                type="password"
                                placeholder="Mínimo 6 caracteres"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                minLength={6}
                                required
                            />
                        </div>
                    </div>

                    {error && (
                        <div className={styles.registroError}>
                            <i className="bi bi-exclamation-circle"></i>
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className={styles.registroButton}
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2"></span>
                                Registrando...
                            </>
                        ) : (
                            <>
                                <i className="bi bi-person-plus"></i>
                                Registrarse
                            </>
                        )}
                    </button>

                </form>

            </div>
        </div>
    );
};

export default Registro;
