import classNames from 'classnames/bind';
import styles from './CircleButton.module.scss';
const cx = classNames.bind(styles);
function CircleButton({ icon, fontSize, onClick, width, height, className, style }) {
    return (
        <div
            className={cx('circle-btn', className)}
            onClick={onClick}
            style={({ width: width, height: height }, style)}
        >
            <i className={icon} style={{ fontSize: fontSize }}></i>
        </div>
    );
}

export default CircleButton;
