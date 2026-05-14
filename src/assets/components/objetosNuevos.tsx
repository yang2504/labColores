import React, { useState, useEffect } from "react";
import "../styles/customShapes.scss";

const CustomShapes: React.FC = () => {

    const [circleHue, setCircleHue] = useState<number>(180);


    const [rectColor, setRectColor] = useState<string>("hsl(0, 70%, 50%)");
    const [intervalTime, setIntervalTime] = useState<number>(1000); // 1000ms por defecto

    useEffect(() => {
        // Evitamos intervalos demasiado pequeños o negativos
        if (intervalTime <= 0) return;

        const interval = setInterval(() => {
            const randomHue = Math.floor(Math.random() * 360);
            setRectColor(`hsl(${randomHue}, 70%, 50%)`);
        }, intervalTime);

        return () => clearInterval(interval);
    }, [intervalTime]);

    return (
        <section className="custom-shapes">
            <h2>colores</h2>

            {/* 1. Círculo */}
            <div className="shape-container">
                <h3>CAMBIO DE COLORES POR SLIDE</h3>
                <div
                    className="circle"
                    style={{ backgroundColor: `hsl(${circleHue}, 70%, 50%)` }}
                ></div>
                <input
                    type="range"
                    min="0"
                    max="360"
                    value={circleHue}
                    onChange={(e) => setCircleHue(Number(e.target.value))}
                />
            </div>

            {/* 2. Rectángulo */}
            <div className="shape-container">
                <h3>cambiar a un color random introducido por teclado</h3>
                <div
                    className="rectangle"
                    style={{ backgroundColor: rectColor }}
                ></div>
                <label>
                    Intervalo de Cambio (ms):
                    <input
                        type="number"
                        min="100"
                        value={intervalTime}
                        onChange={(e) => setIntervalTime(Number(e.target.value))}
                    />
                </label>
            </div>
        </section>
    );
};

export default CustomShapes;
