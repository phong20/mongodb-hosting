import className from 'classnames/bind';
import styles from './Header.module.scss';
import SuggestItem from './components/SuggestItem';
import SettingItem from './components/SettingItem';
import defaultIcon from '~/assets/images/icons/default.jpg';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const cx = className.bind(styles);
function Header() {
    const [value, setValue] = useState('');
    const [isFocus, setIsFocus] = useState(false);
    const [list, setList] = useState([]);
    const rootDir = localStorage.getItem('rootDir');
    const navigate = useNavigate();
    useEffect(() => {
        axios
            .post('http://localhost/mongodb-hosting/backend/action/', {
                rootDir: rootDir,
                type: 'getalldb',
            })
            .then(function (response) {
                setList(response.data);
            })
            .catch(function (error) {
                console.log(error);
            });
    }, [isFocus]);
    return (
        <div className={cx('header-container')}>
            <div className={cx('header')}>
                <div className={cx('header-left')}>
                    <button className={cx('nav-btn', 'arrow-back', 'header-btn', 'disabled')}>
                        <i className={cx('icon', 'header-btn__icon', 'ic-back')}></i>
                    </button>
                    <button className={cx('nav-btn', 'arrow-forward', 'header-btn', 'disabled')}>
                        <i className={cx('icon', 'header-btn__icon', 'ic-forward')}></i>
                    </button>
                    <div className={cx('search')}>
                        <div className={cx('search-container', { 'is-collapse': isFocus })}>
                            <button className={cx('search-btn', 'nav-btn')}>
                                <i className={cx('icon', 'search-container__icon', 'ic-search')}></i>
                            </button>
                            <div className={cx('input-wapper')}>
                                <input
                                    className={cx('input-search')}
                                    placeholder="Filter your data"
                                    value={value}
                                    onFocus={() => setIsFocus(true)}
                                    onChange={(e) => setValue(e.target.value)}
                                />
                            </div>
                        </div>
                        {isFocus && (
                            <div className={cx('suggest-list')}>
                                <div className={cx('suggest-list__content')}>
                                    <div className={cx('suggest-list__title')}>Suggestion for you</div>
                                </div>
                                {list.length !== 0 &&
                                    list.map((item) => (
                                        <SuggestItem
                                            title={item.name}
                                            onClick={() => {
                                                navigate('/collection', {
                                                    state: {
                                                        id: item.id,
                                                        dir: item.dir,
                                                        dbDir: item.dbDir && item.dbDir,
                                                    },
                                                });
                                            }}
                                        />
                                    ))}
                                {/* <SuggestItem title="abc" />
                                <SuggestItem title="abc" />
                                <SuggestItem title="abc" /> */}
                            </div>
                        )}
                    </div>
                </div>
                <div className={cx('header-right')}>
                    <SettingItem type="a" icon="ic-20-VIP-2" content="Upgrade to VIP" />
                    <SettingItem type="span" icon="ic-upload" content="Upload" />
                    <SettingItem type="div" icon="ic-settings" content="Settings" />
                    <div className={cx('view-profile')}>
                        <button className={cx('nav-btn', 'view-profile__btn')}>
                            <img className={cx('is-rounded', 'is-40x40', 'm-r-10')} src={defaultIcon} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Header;
