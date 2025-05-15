import React from "react";

type ButtonProps = {
  variant?: "primary" | "secondary" | "outline" | "outline2" | "white";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  fullWidth?: boolean;
};

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  children,
  onClick,
  href,
  className = "",
  fullWidth = false,
}) => {
  const baseClasses = "font-medium rounded transition-colors";

  const variantClasses = {
    primary: "bg-[#00A63E] hover:bg-green-600 text-white",
    secondary: "bg-blue-600 hover:bg-blue-700 text-white",
    outline: "border border-[#193CB8] hover:bg-gray-100 text-[#193CB8]",
    outline2: "border border-[#FFFFFF] hover:border-gray-200 text-[#ffffff]",
    white: "bg-white hover:bg-white-100 text-[#00A63E]",
  };

  const sizeClasses = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2",
    lg: "px-6 py-3 text-lg",
  };

  const widthClass = fullWidth ? "w-full" : "";

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
