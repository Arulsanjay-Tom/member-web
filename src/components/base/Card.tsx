interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hover3d?: boolean;
}

export default function Card({ children, className = '', onClick, hover3d = false }: CardProps) {
  const baseClasses = 'bg-white rounded-xl shadow-md border border-gray-100 transition-all duration-300';
  const hoverClasses = onClick ? 'cursor-pointer hover:shadow-lg' : '';
  const hover3dClasses = hover3d ? 'transform hover:scale-105 hover:rotate-1 hover:shadow-2xl' : '';
  
  return (
    <div 
      className={`${baseClasses} ${hoverClasses} ${hover3dClasses} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}