import className from 'classnames/bind';
import styles from './Connect.module.scss';
import { General, Authentication, TLSSSL, ProxySSL } from './components/Tabs';
import CircleButton from '~/components/CircleButton';
import Switch from '~/components/Switch';
import TabsUI from '~/components/TabsUI';
import tabs from './TabsList';
import { useState } from 'react';
const cx = className.bind(styles);
function Connect() {
    const [isShowed, setIsShowed] = useState(false);
    const [uri, setUri] = useState('mongodb://localhost:27017/');
    return (
        <div className={cx('connect-container')}>
            <div className={cx('new-connection')}>
                <div className={cx('Header_header__sXlor', 'connect-header')}>
                    <div className={cx('Header_header-left__MpTuJ', 'connect-header')}>
                        <div>
                            <h2>New Connection</h2>
                            <span className="op-0-6 lh-2-0 fs-14">Connect to a MongoDB deployment</span>
                        </div>
                    </div>
                    <div className={cx('Header_header-right__0vFHG', 'connect-header')}>
                        <div className={cx('favorite-container')}>
                            <div className={cx('favorite-content')}>
                                <div className={cx('favorite', 'm-l-7')}>
                                    <i className={cx('fs-20', 'fa-light fa-star')}></i>
                                </div>
                                <span className="fs-10">FAVORITE</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={cx('Header_header__sXlor', 'connect-header')}>
                    <div className={cx('Header_header-left__MpTuJ', 'connect-header')}>
                        <div className="flex-m m-b-3">
                            <span className="fs-14">URI</span>
                            <CircleButton className="m-l-4 fs-13" icon="fa-solid fa-circle-info" width="10px" />
                        </div>
                    </div>
                    <div className={cx('Header_header-right__0vFHG', 'connect-header')}>
                        <div className="flex-m">
                            <span className="m-r-5 fs-14 fw-700">Edit Connection String</span>
                            <Switch />
                        </div>
                    </div>
                </div>
                <div className={cx('connect-input')}>
                    <input type="text" value={uri} onChange={(e) => setUri(e.target.value)} />
                </div>
                <div className={cx('advanced-connection', 'cs-poiter', 'm-t-20', 'm-b-30', 'p-l-10')}>
                    <div onClick={() => setIsShowed(!isShowed)}>
                        <i
                            className={cx(
                                'fs-17',
                                { 'fa-solid fa-angle-right': !isShowed },
                                { 'fa-solid fa-angle-down': isShowed },
                                'm-r-10',
                            )}
                        ></i>
                        <span className="fs-14 m-b-20 fw-700">Advanced Connection Options</span>
                    </div>
                    {isShowed && (
                        <TabsUI tabs={tabs} tabItemStyle={{ fontSize: '18px' }}>
                            <General />
                            <Authentication />
                            <TLSSSL />
                            <ProxySSL />
                            <div></div>
                            <div></div>
                        </TabsUI>
                    )}
                </div>
                <div className={cx('Header_header__sXlor', 'header-bottom')}>
                    <div className={cx('Header_header-left__MpTuJ', 'm-t-20')}>
                        <button className={cx('save-btn')}>Save</button>
                    </div>
                    <div className={cx('Header_header-right__0vFHG', 'm-t-20')}>
                        <button className={cx('save-btn')}>Save & connect</button>
                        <button className={cx('connect-btn')}>Connect</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Connect;
