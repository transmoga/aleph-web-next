"use client";

interface AlephLogoProps {
  className?: string;
  fill?: string;
}

export function AlephLogo({ className = "", fill = "currentColor" }: AlephLogoProps) {
  return (
    <svg 
      viewBox="0 0 663 140" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Aleph"
    >
      <path 
        d="M1.19209e-07 140L30 -1.90735e-06H85L115 140H88.4L83.4 116H31.6L26.6 140H1.19209e-07ZM36.8 91H78.2L64.8 25.6H50.2L36.8 91ZM147.094 140V-1.90735e-06H172.494V115.6H243.694V140H147.094ZM275.641 140V-1.90735e-06H376.241V24H300.641V50H362.241V74H300.641V116H376.241V140H275.641ZM415.32 140V-1.90735e-06H483.72C506.92 -1.90735e-06 518.52 15.6 518.52 34.8V45.4C518.52 64.6 506.92 80.4 483.72 80.4H440.32V140H415.32ZM440.32 55.4H483.72C489.52 55.4 493.52 51 493.52 45.2V34.8C493.52 29.2 489.52 24.6 483.72 24.6H440.32V55.4ZM637.563 140V77.8H581.563V140H556.563V-1.90735e-06H581.563V53.8H637.563V-1.90735e-06H662.563V140H637.563Z" 
        fill={fill}
      />
    </svg>
  );
}
