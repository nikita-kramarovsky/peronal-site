import './Image.css';

type ImageProps = {
  src: string;
  alt: string;
  className?: string;
  width?: number | string;
  height?: number | string;
};

export const Image = ({
  src,
  alt,
  className = '',
  width,
  height
}: ImageProps) => {
  return (
    <img
      src={src}
      alt={alt}
      className={`image ${className}`}
      width={width}
      height={height}
    />
  );
};