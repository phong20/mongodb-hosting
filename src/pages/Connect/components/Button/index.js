import className from 'classnames/bind';
import { useState } from 'react';
import styles from './Button.module.scss';
const cx = className.bind(styles);
function Button(props) {
    return (
        <button
            className={cx('connect-button', 'm-r-10', { active: props.isActive })}
            isActive={props.isActive}
            style={{ padding: props.padding }}
            onClick={props.onClick}
        >
            {props.title}
        </button>
    );
}
function RenderButtonList({ list, padding, onClick }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    return (
        <div>
            {list.map((item, index) => {
                return (
                    <Button
                        title={item.title}
                        isActive={currentIndex === index}
                        onClick={() => {
                            setCurrentIndex(index);
                            onClick(item, index);
                        }}
                        padding={padding}
                    />
                );
            })}
        </div>
    );
}

export { RenderButtonList };
export default Button;
