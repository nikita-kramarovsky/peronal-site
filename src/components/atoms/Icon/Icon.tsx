import { JSX } from 'react';
import './Icon.css';

type IconProps = {
  name: 'github' | 'linkedin';
};

const icons: Record<string, JSX.Element> = {
  github: <svg width="24" height="24" fill="currentColor"><path d="..."/></svg>,
  linkedin: <svg width="24" height="24" fill="currentColor"><path d="..."/></svg>,
};

const Icon = ({ name }: IconProps) => {
  return <span className="icon">{icons[name]}</span>;
};

export default Icon;
