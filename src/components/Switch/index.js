import className from 'classnames/bind';
import styles from './Switch.module.scss';
const cx = className.bind(styles);
function Switch({ onChange, checked }) {
    return (
        <label className={cx('switch')}>
            <input type="checkbox" onChange={onChange} checked={checked} />
            <span className={cx('slider', 'round')}></span>
        </label>
    );
}

export default Switch;
