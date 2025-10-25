// /src/components/Calculator.jsx
import { useState } from "react";
import { create, all } from "mathjs";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import "./calculator.css";

const math = create(all, { number: "number", precision: 64 });

function Calculator() {
  // Pantalla tipo calculadora física
  const [display, setDisplay] = useState("");
  const [expression, setExpression] = useState("");

  // Animaciones de botón
  const btnAnim = {
    whileHover: { y: -3, boxShadow: "0 6px 18px rgba(138,138,255,0.22)" },
    whileTap: { scale: 0.98, y: 1 },
    transition: { type: "spring", stiffness: 400, damping: 20 },
  };

  // Helpers
  const isOperator = (ch) => ["+", "-", "*", "/"].includes(ch);
  const canAddDot = (expr) => {
    const parts = expr.split(/[+\-*/]/);
    const last = parts[parts.length - 1];
    return !last.includes(".");
  };

  const handleInput = (raw) => {
    const map = { "×": "*", "÷": "/" };
    const ch = map[raw] || raw;

    if (/^[0-9]$/.test(ch)) {
      setDisplay((d) => (d === "0" ? ch : d + ch));
      return;
    }

    if (ch === ".") {
      setDisplay((d) => {
        if (d === "" || isOperator(d.slice(-1))) return d + "0.";
        if (canAddDot(d)) return d + ".";
        return d;
      });
      return;
    }

    if (isOperator(ch)) {
      setDisplay((d) => {
        if (d === "" && ch === "-") return "-";
        if (d === "") return d;
        const last = d.slice(-1);
        if (isOperator(last)) return d.slice(0, -1) + ch;
        return d + ch;
      });
      return;
    }
  };

  // Transformaciones sobre el último número
  const transformLastNumber = (expr, transformFn) => {
    if (!expr) return expr;
    const m = expr.match(/^(.*?)([-+]?[0-9]*\.?[0-9]+)([^0-9.]*)$/);
    if (!m) return expr;
    const [, head, num, tail] = m;
    const n = Number(num);
    if (!Number.isFinite(n)) return expr;
    const newNum = String(transformFn(n));
    return head + newNum + tail;
  };

  const handleToggleSign = () => {
    setDisplay((d) => {
      if (!d) return d;
      if (["+", "-", "*", "/"].includes(d.slice(-1))) return d + "-";
      return transformLastNumber(d, (n) => -n);
    });
  };

  const handlePercent = () => {
    setDisplay((d) => transformLastNumber(d, (n) => n / 100));
  };

  const handleClear = () => { setDisplay(""); setExpression(""); };
  const handleDelete = () => setDisplay((d) => d.slice(0, -1));

  const handleEquals = () => {
    if (!display) return;
    try {
      const raw = math.evaluate(display);
      const formatted = math.format(raw, { lowerExp: -6, upperExp: 20, precision: 14 });
      setExpression(display);
      setDisplay(String(formatted));
    } catch (e) {
      console.error(e);
      toast.error("Expresión inválida");
    }
  };

  // Layout como la referencia
  const rows = [
    ["C", "+/-", "%", "÷"],
    ["7", "8", "9", "×"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "DEL", "="],
  ];

  const onButton = (label) => {
    if (label === "C") return handleClear();
    if (label === "DEL") return handleDelete();
    if (label === "=") return handleEquals();
    if (label === "+/-") return handleToggleSign();
    if (label === "%") return handlePercent();
    return handleInput(label);
  };

  return (
    <div>
      <div className="blob"></div>
      <div className="calculator">
        <h2>Calculadora React ⚡</h2>
        <div className="calc-display" aria-label="pantalla-calculadora" role="textbox">
          <div className="display-result">{display === "" ? "0" : display}</div>
          <div className="display-exp">{expression}</div>
        </div>

        <div className="calc-grid">
          {rows.flat().map((label) => {
            const isOp = ["+", "-", "×", "÷", "%", "+/-"].includes(label);
            const isEq = label === "=";
            const isCtrl = label === "C" || label === "DEL";
            const cls = `btn ${isOp ? "btn-operator" : ""} ${isEq ? "btn-equal" : ""} ${isCtrl ? "btn-ctrl" : ""}`.trim();
            return (
              <motion.button
                key={label}
                className={cls}
                {...btnAnim}
                onClick={() => onButton(label)}
                aria-label={`botón ${label}`}
              >
                {label}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Calculator;