import React from 'react';
import { useAuth } from '../../context/authContext';
import { Navigate } from 'react-router-dom';
const ProtectedRoute = ({ 
    children, 
    rolesPermitidos = []
}) => {

    const { user, loading, tieneRol } = useAuth();

    // Mientras se verifica el estado de autenticación, mostramos un mensaje de carga.src/componentes/ProtectedRoute/PotectedRoute.jsx
    // Esto es crucial para no redirigir al login prematuramente en una recarga de página.
    if (loading) {
        return <div>Cargando...</div>;
    }

    // Si no hay un usuario autenticado - redirigimos al login.
    if (!user) {
        return <Navigate to="/login" />;
    }

    // Si el user NO tiene rol admin, redirigimos al login.
    if (!tieneRol('admin')) {
        // Si su rol no está incluido en la lista de roles permitidos, redirigimos al login.
        if (rolesPermitidos && !tieneRol(rolesPermitidos)) {
            return <Navigate to="/login" />;
        }
    }

    // Si hay un usuario, renderizamos el componente hijo que está siendo protegido.
    return <>{children}</>; 
};

export default ProtectedRoute;