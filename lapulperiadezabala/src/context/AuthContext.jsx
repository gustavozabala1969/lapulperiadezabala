
import React, {
    createContext,
    useState,
    useContext,
    useEffect
} from 'react';

import {
    getAuth,
    onAuthStateChanged,
    signOut,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from 'firebase/auth';

import {
    getFirestore,
    doc,
    setDoc,
    onSnapshot
} from 'firebase/firestore';

// Crear el contexto
export const AuthContext = createContext();

// Hook personalizado
export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth debe ser usado dentro de un AuthProvider');
    }

    return context;
};

// Proveedor del contexto
export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const auth = getAuth();
    const db = getFirestore();

    // Registrar un usuario y crear su documento en Firestore
    const signup = async (email, password, nombre) => {

        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        const nuevoUsuario = userCredential.user;

        const datosUsuario = {
            email: nuevoUsuario.email,
            nombre: nombre.trim(),
            roles: ['user']
        };

        // El ID del documento será el UID de Firebase Authentication
        await setDoc(
            doc(db, 'usuarios', nuevoUsuario.uid),
            datosUsuario
        );

        return userCredential;
    };

    // Iniciar sesión
    const login = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    };

    // Cerrar sesión
    const logout = () => {
        return signOut(auth);
    };

    // Verificar si el usuario tiene un rol determinado.
    // El rol admin tiene acceso a todas las opciones.
    const tieneRol = (rol) => {
        return user?.roles?.includes('admin') ||
            user?.roles?.includes(rol) ||
            false;
    };

    // Escuchar cambios en Authentication y Firestore
    useEffect(() => {

        let unsubscribeUsuario = () => {};

        const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {

            // Cancelar la suscripción anterior a Firestore
            unsubscribeUsuario();

            if (!currentUser) {
                setUser(null);
                setLoading(false);
                return;
            }

            const userDocRef = doc(db, 'usuarios', currentUser.uid);

            // Escuchar el documento del usuario
            unsubscribeUsuario = onSnapshot(
                userDocRef,
                (userDocSnap) => {

                    const datosUsuario = userDocSnap.exists()
                        ? userDocSnap.data()
                        : {};

                    const roles = Array.isArray(datosUsuario.roles)
                        ? datosUsuario.roles
                        : ['user'];

                    setUser({
                        ...currentUser,
                        nombre: datosUsuario.nombre || '',
                        roles
                    });

                    setLoading(false);
                },
                (error) => {

                    console.error(
                        'Error obteniendo los datos del usuario:',
                        error
                    );

                    setUser({
                        ...currentUser,
                        nombre: '',
                        roles: ['user']
                    });

                    setLoading(false);
                }
            );
        });

        // Limpiar las suscripciones al desmontar
        return () => {
            unsubscribeAuth();
            unsubscribeUsuario();
        };

    }, [auth, db]);

    // Datos y funciones disponibles desde el contexto
    const value = {
        user,
        loading,
        signup,
        login,
        logout,
        tieneRol
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
