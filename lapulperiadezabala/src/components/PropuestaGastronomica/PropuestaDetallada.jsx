import { useState, useEffect } from "react";
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useCart } from "../../context/cartContext";
import { readEventoXId } from "../../services/PropuestasService";

import { buscarLogo, obtenerDiaSemana, obtenerNumeroDia, obtenerMes, formatearFecha } from "../../utils/funciones";

import styles from './PropuestaDetallada.module.css';

function PropuestaDetallada() {

    const { id } = useParams();
    const [propuesta, setPropuesta] = useState("");
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {
        readEventoXId(id)
        .then((datos) => {
            setPropuesta(datos);
        })
        .catch((error) => {
            setError(error.message);
            console.log(error.message);
        })
        .finally(() => {
            setCargando(false);
        });
    },[id]);

    const thisOpcionGastronomica = { ...propuesta};

    const [contadorMayores, setCantidadMayores] = useState(0);
    const [contadorMenores, setCantidadMenores] = useState(0);
    const [cantidadTotal,  setCantidadTotal] = useState(0);
    const [montoTotal, setMontoTotal] = useState(0);
    const [lugaresDisponible, setLugaresDisponible] = useState(0);
    const [logo, setLogo] = useState("");
    const [urlImagen, setUrlImagen] = useState(null);

 
    const { addToCart, getCantMayores, getCantMenores } = useCart();

    const contadorMayorActual = getCantMayores(thisOpcionGastronomica.id);
    const contadorMenorActual = getCantMenores(thisOpcionGastronomica.id);

    useEffect(() => {

        const disponibles =
            Number(thisOpcionGastronomica.capacidadTotal) -
            Number(thisOpcionGastronomica.capacidadOcupada);

        setLugaresDisponible(disponibles);
        setLogo(buscarLogo(thisOpcionGastronomica.tipo));

    }, [propuesta]);

    useEffect(() => {

        const wCantidadTotal = contadorMenores + contadorMayores;
        setCantidadTotal(wCantidadTotal);

        const totalMenores = contadorMenores * parseInt(thisOpcionGastronomica.precioMenores);
        const totalMayores = contadorMayores * parseInt(thisOpcionGastronomica.precioMayores);
        const montoTotal = totalMenores + totalMayores;
        setMontoTotal(montoTotal);

    }, [contadorMenores, contadorMayores, propuesta]);


    const sumarMayores = () => {

        const wCantidadTotal = contadorMenores + contadorMayores;
        if (wCantidadTotal < lugaresDisponible) {
            setCantidadMayores(contadorMayores + 1);
            setCantidadTotal(wCantidadTotal);
        }
    }

    const restarMayores = () => {
        if (contadorMayores > 0) {
            setCantidadMayores(contadorMayores - 1);
            const wCantidadTotal = contadorMenores + contadorMayores;
            setCantidadTotal(wCantidadTotal);
        }
    }

    const sumarMenores = () => {
        const wCantidadTotal = contadorMenores + contadorMayores;
        if (wCantidadTotal < lugaresDisponible) {
            setCantidadMenores(contadorMenores + 1);
            setCantidadTotal(wCantidadTotal);
        }
    }

    const restarMenores = () =>  {
        if (contadorMenores > 0) {
            setCantidadMenores(contadorMenores - 1);
            const wCantidadTotal = contadorMenores + contadorMayores;
            setCantidadTotal(wCantidadTotal);
        }
    }

    const handleAddToCart = () => {
        addToCart(thisOpcionGastronomica, contadorMayores, contadorMenores);
        //  alert(`Agregaste mayores: ${contadorMayores} y menores: ${contadorMenores} de ${thisOpcionGastronomica.fecha} (id: ${thisOpcionGastronomica.id})al carrito.`);
    };


    return (
        <section className={styles.seccion}>

            {cargando && (
                <p className={styles.mensaje}>Cargando datos...</p>
            )}

            {!cargando && error !== "" && (
                <p className={styles.mensaje}>
                    Error al buscar información del evento gastronómico.
                </p>
            )}

            {!cargando && error === "" && propuesta && (
                <div className={styles.detalleEvento}>

                    {/* TARJETA DEL EVENTO */}
                    <article className={styles.card}>

                        <p className={styles.fecha}
                        title={formatearFecha(thisOpcionGastronomica.fecha)}>
                            <span>
                                <strong>
                                    {obtenerDiaSemana(thisOpcionGastronomica.fecha)}
                                </strong>
                                &nbsp;{obtenerNumeroDia(thisOpcionGastronomica.fecha)}
                                &nbsp;de&nbsp;{obtenerMes(thisOpcionGastronomica.fecha)}
                            </span>

                            {thisOpcionGastronomica.musica && (
                                <span className={styles.musica}>
                                    <i className="bi bi-music-note-beamed"></i>
                                </span>
                            )}

                            {thisOpcionGastronomica.destacado && (
                                <span className={styles.destacado}>
                                    <i className="bi bi-star-fill"></i>
                                </span>
                            )}
                        </p>

                        <div className={styles.logoContainer}>
                            <img
                                src={logo || null}
                                alt={`Logo ${thisOpcionGastronomica.tipo}`}
                                className={styles.logo}
                            />
                        </div>

                        {thisOpcionGastronomica.descripcion && (
                            <div className={styles.contenido}>
                                <p className={styles.descripcion}>
                                    {thisOpcionGastronomica.descripcion}
                                </p>
                            </div>
                        )}

                        {thisOpcionGastronomica.precioMayores && (
                            <div className={styles.lineaSeleccion}>
                                <span className={styles.tipoPersona}>Adultos</span>

                                <span className={styles.precio}>
                                    ${' '}{Number(thisOpcionGastronomica.precioMayores).toLocaleString('es-AR')}
                                </span>

                                <div className={styles.selectorCantidad}>
                                    <button
                                        type="button"
                                        className={styles.botonCantidad}
                                        onClick={restarMayores}
                                        disabled={contadorMayores === 0}
                                        aria-label="Restar adulto"
                                    >
                                        −
                                    </button>

                                    <span className={styles.contador}>
                                        {contadorMayores}
                                    </span>

                                    <button
                                        type="button"
                                        className={styles.botonCantidad}
                                        onClick={sumarMayores}
                                        disabled={cantidadTotal >= lugaresDisponible}
                                        aria-label="Sumar adulto"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                        )}

                        {thisOpcionGastronomica.precioMenores && (
                            <div className={styles.lineaSeleccion}>
                                <span className={styles.tipoPersona}>Menores</span>

                                <span className={styles.precio}>
                                    ${' '}{Number(thisOpcionGastronomica.precioMenores).toLocaleString('es-AR')}
                                </span>

                                <div className={styles.selectorCantidad}>
                                    <button
                                        type="button"
                                        className={styles.botonCantidad}
                                        onClick={restarMenores}
                                        disabled={contadorMenores === 0}
                                        aria-label="Restar menor"
                                    >
                                        −
                                    </button>

                                    <span className={styles.contador}>
                                        {contadorMenores}
                                    </span>

                                    <button
                                        type="button"
                                        className={styles.botonCantidad}
                                        onClick={sumarMenores}
                                        disabled={cantidadTotal >= lugaresDisponible}
                                        aria-label="Sumar menor"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                        )}

                        {thisOpcionGastronomica.precioMenores && (
                            <div className={styles.lineaSeleccion}>
                                <span className={styles.tipoPersona}>Total</span>

                                <span className={styles.montoTotal}>
                                    ${' '}{Number(montoTotal).toLocaleString('es-AR')}
                                </span>
                            </div>
                        )}

                        <p className={styles.disponibilidad}>
                            <span>
                                <strong>{lugaresDisponible}</strong> lugares disponibles
                            </span>
                        </p>

                        <div className={styles.lineaSeleccion}>
                            <button
                                type="button"
                                onClick={handleAddToCart}
                                disabled={cantidadTotal === 0}
                            >
                                Agregar {cantidadTotal} al Carrito
                            </button>
                        </div>

                    </article>

                    {/* INFORMACIÓN DEL EVENTO */}
                    <aside className={styles.informacion}>

                        <h2>¿Qué incluye tu tarjeta?</h2>

                        <div className={styles.separador}></div>

                        <ul className={styles.listaIncluye}>
                            <li>
                                <i className="bi bi-check-circle-fill"></i>
                                <span>
                                    {/* <strong>Mesa libre de platos fríos</strong>
                                    <small> */}
                                        {thisOpcionGastronomica.observaciones}
                                    {/* </small>*/}
                                </span>
                            </li>

                            {/*  
                            <li>
                                <i className="bi bi-check-circle-fill"></i>
                                <span>Empanadas</span>
                            </li>

                            <li>
                                <i className="bi bi-check-circle-fill"></i>
                                <span>Menú del día</span>
                            </li>
                            */}

                            <li>
                                <i className="bi bi-check-circle-fill"></i>
                                <span>Cubiertos</span>
                            </li>

                            {thisOpcionGastronomica.musica && (
                                <li>
                                    <i className="bi bi-music-note-beamed"></i>
                                    <span>
                                        {thisOpcionGastronomica.musica}
                                    </span>
                                </li>
                            )}
                        </ul>

                        <div className={styles.noIncluye}>
                            <h3>
                                <i className="bi bi-x-circle-fill"></i>
                                No incluye Bebida
                            </h3>
                        </div>

                        <div className={styles.avisoPago}>
                            <i className="bi bi-info-circle-fill"></i>
                            <p>
                                <strong>Importante: </strong>
                                La tarjeta debe abonarse previamente al evento.
                            </p>
                        </div>

                    </aside>

                </div>
            )}

        </section>
    );


}
export default PropuestaDetallada;