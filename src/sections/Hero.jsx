import { motion } from 'motion/react';
import banner from '../assets/banner.jpg';
import BlurText from '../components/BlurText.jsx';
import Boton from '../components/Boton.jsx';

// Banner al estilo Anode: texto abajo a la izquierda (donde la foto no tiene personas).
export default function Hero() {
  return (
    <section className="hero">
      <motion.img
        className="hero__imagen"
        src={banner}
        alt=""
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="hero__velo" />
      <div className="contenedor hero__contenido">
        <motion.div
          className="hero__marca"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="hero__punto" /> Diagnóstico gratis en 5 minutos
        </motion.div>
        <motion.hr
          className="hero__linea"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <h1 className="hero__titulo">
          <BlurText as="span" text="La energía reactiva le está costando millones." delay={90} trigger="load" />
          <BlurText
            as="span"
            className="hero__titulo-lima"
            text="Es hora de recuperarlos."
            delay={90}
            startDelay={0.55}
            trigger="load"
          />
        </h1>
        <motion.div
          className="hero__pie"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero__bajada">
            Eliminamos el cobro por energía reactiva de su factura y la solución se paga con el mismo
            ahorro, sin inversión inicial.
          </p>
          <div className="hero__acciones">
            <Boton to="/diagnostico">Descubra cuánto está perdiendo</Boton>
            <Boton href="#que-hacemos" variante="vidrio">
              Cómo funciona
            </Boton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
