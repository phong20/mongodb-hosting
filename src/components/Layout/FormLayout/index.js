import className from 'classnames/bind';
import styles from './FormLayout.module.scss';
import bgLogin from '~/assets/images/bg-01.jpg';
import ScrollBar from '~/components/ScrollBar';
const cx = className.bind(styles);
function FormLayout({ children }) {
    return (
        <div>
            <div className={cx('limiter')}>
                <ScrollBar>
                    <div className={cx('container-login100')} style={{ backgroundImage: `url(${bgLogin})` }}>
                        <div className={cx('wrap-login100', 'p-l-55', 'p-r-55', 'p-t-65', 'p-b-54')}>
                            <div className={cx('login100-form', 'validate-form')}>{children}</div>
                        </div>
                    </div>
                </ScrollBar>
            </div>

            <div id="dropDownSelect1"></div>
        </div>
    );
}

export default FormLayout;
