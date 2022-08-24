import className from 'classnames/bind';
import styles from './Input.module.scss';
const cx = className.bind(styles);
function Input({ value, onChange, style, width, height, className, children, title }) {
    return (
        <div className={className}>
            <span className="fw-700 fs-14 lh-2-0">{title}</span>
            <div className="flex-m">
                <div className={cx('connect-input')} style={style || { width: width, height: height }}>
                    <input type="text" value={value} onChange={onChange} />
                </div>
                {children}
            </div>
        </div>
    );
}

export default Input;
