import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "accent" | "outline";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function Button({
  children,
  onClick,
  href,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
}: ButtonProps) {
  const baseStyle =
    "font-poppins font-medium px-6 py-2.5 rounded-lg transition-all duration-300 transform active:scale-95 inline-flex items-center justify-center text-sm cursor-pointer shadow-sm hover:shadow-md disabled:bg-gray-400 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-[#0B4DB6] text-white hover:bg-blue-700",
    secondary: "bg-[#FFC107] text-[#1F2937] hover:bg-[#e0ab07]",
    accent: "bg-[#1FA84A] text-white hover:bg-[#1a8f3e]",
    outline: "border border-gray-300 text-gray-700 bg-white hover:bg-gray-50",
  };

  const combinedStyles = `${baseStyle} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedStyles} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedStyles} disabled={disabled}>
      {children}
    </button>
  );
}
