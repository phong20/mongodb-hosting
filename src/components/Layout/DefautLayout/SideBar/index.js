import className from 'classnames/bind';
import styles from './SideBar.module.scss';
import logo from '~/assets/images/icons/mongodb-logo.svg';
import NavbarList from './components/NavbarList';
import ScrollBar from '~/components/ScrollBar';
import { Link } from 'react-router-dom';
import { useState } from 'react';
const cx = className.bind(styles);
function SideBar() {
    const [isScroll, setIsScroll] = useState(false);
    return (
        <div className={cx('wapper')}>
            <div className={cx('content')}>
                <div className={cx('logo')}>
                    <img src={logo} className={cx('mongodb-logo', 'm-l-30')} />
                </div>
                <div className={cx('navbar-main', 'm-t-6', 'm-b-15')}>
                    <NavbarList index={0} />
                </div>
                <div className={cx('seprator')}></div>
                <ScrollBar
                    className={cx('scrollbar', 'm-t-10', { 'is-mark': isScroll })}
                    onScrollFrame={(values) => (values.top > 0 ? setIsScroll(true) : setIsScroll(false))}
                >
                    <NavbarList className="m-t-5" index={1} />
                    <div className={cx('info-nav', 'm-t-15')}>
                        <div className={cx('info-text')}>
                            <span>STATISTICS</span>
                            <br />
                            <span>0/100 Databases</span>
                            <br />
                            <span>0/5GB Used</span>
                            <br />
                            <span>0/100 Collections</span>
                        </div>
                        <Link to="/dashboard">
                            <button className={cx('see-more-btn', 'is-outlined', 'nav-btn')}>
                                <span>SEE MORE</span>
                            </button>
                        </Link>
                    </div>
                    <div className={cx('upgrade-banner')}>
                        <div className={cx('upgrade-text')}>Upgrade to VIP with unlimited database and collection</div>
                        <Link to="/shopping" className={cx('upgrade-btn', 'nav-btn', 'is-outlined')}>
                            Upgrade VIP
                        </Link>
                    </div>
                </ScrollBar>
                <div className={cx('create-database')}>
                    <button className={cx('create-btn')}>
                        <i className="fa-light fa-rectangle-terminal"></i>
                        <span>MONGOSH</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default SideBar;
