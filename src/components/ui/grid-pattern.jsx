import React, { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';

const GridPattern = ({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  strokeDasharray = "0",
  className,
  ...props
}) => {
  const id = React.useId();
  const [animatedSquares, setAnimatedSquares] = useState([]);

  // Função que gera UM quadrado aleatório
  const spawnSquare = () => {
    const maxCols = Math.floor(window.innerWidth / width);
    const maxRows = Math.floor(window.innerHeight / height);

    return {
      id: Date.now() + Math.random(), // id único
      x: Math.floor(Math.random() * maxCols),
      y: Math.floor(Math.random() * maxRows),
    };
  };

  useEffect(() => {
    // Intervalo curto que decide aleatoriamente spawnar novos quadrados
    const interval = setInterval(() => {
      if (Math.random() < 0.6) { // ~60% de chance de nascer algo
        setAnimatedSquares(prev => [...prev, spawnSquare()]);
      }
    }, 300); // a cada 300ms tentamos "chover" um

    return () => clearInterval(interval);
  }, [width, height]);

  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full fill-gray-400/30 stroke-gray-400/30",
        className
      )}
      {...props}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path
            d={`M.5 ${height}V.5H${width}`}
            fill="none"
            strokeDasharray={strokeDasharray}
          />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill={`url(#${id})`} />

      {animatedSquares.map(square => (
        <AnimatedRect
          key={square.id}
          square={square}
          width={width}
          height={height}
          onComplete={() =>
            setAnimatedSquares(prev => prev.filter(s => s.id !== square.id))
          }
        />
      ))}
    </svg>
  );
};

// Componente de quadrado animado (aparece e some sozinho)
const AnimatedRect = ({ square, width, height, onComplete }) => {
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    // Aparece suavemente
    const fadeIn = setTimeout(() => setOpacity(0.7), 50);

    // Desaparece depois de um tempo
    const fadeOut = setTimeout(() => setOpacity(0), 1200);

    // Remove do DOM após fadeOut
    const cleanup = setTimeout(() => onComplete(), 10000);

    return () => {
      clearTimeout(fadeIn);
      clearTimeout(fadeOut);
      clearTimeout(cleanup);
    };
  }, [onComplete]);

  return (
    <rect
      width={width - 2}
      height={height - 2}
      x={square.x * width + 1}
      y={square.y * height + 1}
      fill={`rgba(96, 165, 250, ${opacity})`}
      style={{
        transition: 'opacity 0.8s ease-in-out',
      }}
    />
  );
};

export { GridPattern };
