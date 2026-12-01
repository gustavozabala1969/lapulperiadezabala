import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/cartContext';
import { useAuth } from '../../context/authContext';
import styles from './Header.module.css';

function Header() {

    const logoLaPulperia = "/imagenes/LaPulperia.png";

    const { user, tieneRol, logout } = useAuth();

    const { getCartQuantity, clearCart } = useCart();
    const totalItems = getCartQuantity();

    const [menuGestionAbierto, setMenuGestionAbierto] = useState(false);

    const cerrarMenuGestion = () => {
        setMenuGestionAbierto(false);
    };

    const handleLogout = async () => {
        try {
            // Primero vaciamos el carrito
            clearCart();

            // Después cerramos la sesión
            await logout();

        } catch (error) {
            console.error('Error al cerrar sesión:', error);
        }
    };

    return (
        <header className={styles.header}>

            <div className={styles.identidad}>

                <img
                    src={logoLaPulperia}
                    className={styles.logo}
                    alt="La Pulpería de Zabala"
                />

                <div className={styles.titulo}>
                    <span>Restaurante Típico de Campo</span>
                </div>

            </div>

            <nav className={styles.nav}>

                <Link to="/home" className={styles.link}>
                    Inicio
                </Link>

                <Link to="/eventos" className={styles.link}>
                    Eventos
                </Link>

                <Link to="/historia" className={styles.link}>
                    Historia
                </Link>

                <Link to="/auspiciantes" className={styles.link}>
                    Auspiciantes
                </Link>

                <Link
                    to="/carrito"
                    className={`${styles.link} ${styles.carrito}`}
                >
                    <span className={styles.iconoCarrito}>🛒</span>
                    <span>Carrito</span>

                    {totalItems > 0 && (
                        <span className={styles.cantidadCarrito}>
                            {totalItems}
                        </span>
                    )}
                </Link>

                {user ? (
                    <>
                        {/* Mostrar Gestion SOLO si el usuario es admin */}
                        {tieneRol('admin') && (
                            <details
                                className={styles.menu_gestion}
                                open={menuGestionAbierto}
                                onToggle={(e) => setMenuGestionAbierto(e.currentTarget.open)}
                            >
                                <summary className={styles.link}>
                                    Gestión
                                    <span className={styles.flecha}>▾</span>
                                </summary>

                                <div className={styles.submenu}>

                                    <Link to="/adminEventos" onClick={cerrarMenuGestion}>
                                        Eventos
                                    </Link>

                                    <Link to="/adminAuspiciantes" onClick={cerrarMenuGestion}>
                                        Auspiciantes
                                    </Link>

                                    <Link to="/adminUsuarios" onClick={cerrarMenuGestion}>
                                        Usuarios
                                    </Link>

                                </div>
                            </details>
                        )}

                        <div className={styles.usuario}>
                            <span className={styles.saludo}>
                                Hola, <strong>{user.nombre || user.email}</strong>
                            </span>

                            <Link
                                to="/"
                                className={styles.cerrarSesion}
                                onClick={handleLogout}
                                title="Cerrar sesión"
                            >
                                <i className="bi bi-box-arrow-right"></i>
                            </Link>
                        </div>
                    </>
                ) : (
                    <Link to="/login" className={styles.link}>Login</Link>
                )}


            </nav>

        </header>
    );
}

export default Header;
