import './Button.css';

type ButtonVariant = 'primary' | 'secondary';
type ButtonSize = 'small' | 'medium' | 'large';

type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
};

export const Button = (props: ButtonProps) => {
  const {
    variant = 'primary',
    size = 'medium',
    children,
    className = '',
    onClick,
    type = 'button',
    disabled = false,
    ariaLabel,
  } = props;

  return (
    <button
      type={type}
      onClick={onClick}
      className={`button ${variant} ${size} ${className}`}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
};
