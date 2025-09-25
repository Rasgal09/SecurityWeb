import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

// Tu componente puede verse un poco diferente, pero la estructura es esta
const Button: React.FC<ButtonProps> = ({ children, className, ...props }) => {
  return (
    <button
      className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-blue-700 dark:hover:bg-blue-800 dark:focus:ring-blue-600 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

// ESTA LÍNEA ES LA MÁS IMPORTANTE
export default Button; // <-- ¡ASEGÚRATE DE QUE SEA 'export default' Y NO 'export const'!