import './Button.css';

type ButtonVariant = 'primary' | 'secondary';

type ButtonProps = {
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
};

export const Button = (props: ButtonProps) => {
  const {
    variant = 'primary',
    children,
    className = '',
    onClick,
    type = 'button',
  } = props;

  return (
    <button
      type={type}
      onClick={onClick}
      className={`button ${variant} ${className}`}
    >
      {children}
    </button>
  );
};
