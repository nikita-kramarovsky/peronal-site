import './SkillChip.css';

type SkillChipProps = {
  label: string;
  className?: string;
};

export const SkillChip = ({ label, className = '' }: SkillChipProps) => {
  return (
    <div className={`skill-chip ${className}`}>
      {label}
    </div>
  );
};