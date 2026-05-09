import { useState } from "react";
import "./ListaGrowOnButton.css";

export default function ListaGrowOnButton() {
    const [grande, setGrande] = useState(false);
    const items = ["HTML", "CSS", "JavaScript", "React", "Node"];

    return (
        <div className="growwrap">
            <button className="growbtn" onClick={() => setGrande((v) => !v)}>
                {grande ? "Tamaño normal" : "Aumentar tamaño"}
            </button>
            <ul className={`growList ${grande ? "growList--big" : ""}`}>
                {items.map((t, i) => (
                    <li key={i} className="growlist__item">{t}</li>
                ))}
            </ul>
        </div>
    );
}