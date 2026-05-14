import React, { useState } from "react";

const contrastChecker: React.FC = () => {
    const [bgColor, setBgColor] = useState<string>("#646cff");

    return (
        <section className="contrast-tool">
            <h3>Prueba Contraste</h3>

            <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)
                }
            />

            <div>

            </div>
        </section>
    );
};

export default contrastChecker;