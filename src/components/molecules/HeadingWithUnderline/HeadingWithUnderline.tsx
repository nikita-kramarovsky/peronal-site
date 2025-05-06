import { Heading, HeadingProps } from '../../atoms/Heading';
import './HeadingWithUnderline.css';

type Props = HeadingProps

export const HeadingWithUnderline = (props: Props) => {
    const {
        level = 'h1',
        children,
        className
    } = props;
    return (
        <div className={`heading-with-underline ${className}`}>
            <Heading level={level}>{children}</Heading>
            <div className="underline" />
        </div>
    );
}
