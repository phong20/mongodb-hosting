import className from 'classnames/bind';
import { useState, useEffect } from 'react';
import styles from './Tab.scss';
import CircleButton from '~/components/CircleButton';
import ScrollBar from '~/components/ScrollBar';
const cx = className.bind(styles);
const $ = document.querySelector.bind(document);
function Tab({
    title,
    tabs,
    tabItem,
    className,
    scrollBar = true,
    onCreateClick,
    children,
    tabContentPadding,
    tabItemStyle,
    index = 0,
}) {
    const [currentIndex, setCurrentIndex] = useState(index);
    const [tab, setTab] = useState(tabs);
    const [lineLeft, setLineLeft] = useState('');
    const [lineWidth, setLineWidth] = useState('');
    useEffect(() => {
        const tabActive = $('.tabs-item.active');
        setLineLeft(tabActive.offsetLeft + 'px');
        setLineWidth(tabActive.offsetWidth + 'px');
    }, [currentIndex]);
    useEffect(() => {
        setCurrentIndex(index);
    }, [index]);
    useEffect(() => {
        setTab(tabs);
    }, [tabs]);
    const handleClick = (e, index) => {
        const tabActive = e.target.closest('.tabs-item:not(.active)');
        setLineLeft(tabActive.offsetLeft + 'px');
        setLineWidth(tabActive.offsetWidth + 'px');
        setCurrentIndex(index);
    };
    return (
        <div className={className}>
            <div className={cx('tabs', 'flex-m')}>
                {tab.map((item, index) => (
                    <div
                        className={cx('tabs-item', index === currentIndex && 'active')}
                        onClick={(e) => handleClick(e, index)}
                        key={index}
                        style={tabItemStyle}
                    >
                        <div className="flex-m">
                            <div>
                                <div className="flex-m"></div>
                                <i className={cx('tabs-icon', item.icon)} style={tabItemStyle}></i>
                                {item.label}
                                <div className={cx('tabs-title')}>{title}</div>
                            </div>
                            <CircleButton
                                className="m-l-10"
                                icon="fa-solid fa-xmark"
                                onClick={() => {
                                    if (currentIndex !== 0) {
                                        tab.splice(currentIndex, 1);
                                        setCurrentIndex(currentIndex - 1);
                                    }
                                }}
                            />
                        </div>
                    </div>
                ))}
                <CircleButton
                    className="m-l-10"
                    icon="fa-solid fa-plus"
                    onClick={() => {
                        setTab([...tab, tabItem]);
                        setCurrentIndex(tab.length);
                        onCreateClick();
                    }}
                />
                <div className={cx('line')} style={{ left: lineLeft, width: lineWidth }}></div>
            </div>

            <div className={cx('tabs-content')}>
                {children.length !== undefined ? (
                    children.map((item, index) => (
                        <div key={index} className={cx('tabs-pane', index === currentIndex && 'active')}>
                            {scrollBar ? (
                                <ScrollBar>
                                    <div className="p-r-20" style={{ padding: tabContentPadding }}>
                                        {item}
                                    </div>
                                </ScrollBar>
                            ) : (
                                item
                            )}
                        </div>
                    ))
                ) : (
                    <div className={cx('tabs-pane', 'active')}>
                        {scrollBar ? (
                            <ScrollBar>
                                <div className="p-r-20">{item}</div>
                            </ScrollBar>
                        ) : (
                            item
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Tab;
