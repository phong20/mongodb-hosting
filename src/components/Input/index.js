import className from 'classnames/bind';
import styles from './Input.module.scss';
const cx = className.bind(styles);
function Input({ title, type, name, placeholder, value, dataSymbol, icon, onChange }) {
    return (
        <div className={cx('wrap-input100', 'validate-input', 'm-b-23')} data-validate="Username is reauired">
            <span className={cx('label-input100')}>{title}</span>
            <input
                className={cx('input100')}
                type={type}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
            />
            {dataSymbol ? (
                <span className={cx('focus-input100')} data-symbol={dataSymbol}></span>
            ) : (
                <i className={cx('focus-input', icon)}></i>
            )}
        </div>
    );
}

export default Input;
