type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`bg-white border border-gray-200 rounded-[16px] p-6 transition hover:-translate-y-1 ${className}`}
    >
      {children}
    </div>
  );
}