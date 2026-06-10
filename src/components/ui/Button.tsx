type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
};

export default function Button({
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const base = "px-6 py-3 rounded-[16px] transition font-medium";

  const styles = {
    primary: "bg-teal-600 text-white hover:opacity-90",
    outline: "border-2 border-white text-white hover:bg-white hover:text-black",
  };

  return (
    <button className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
}