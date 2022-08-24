import className from 'classnames/bind';
import { useState, useEffect } from 'react';
import styles from './TabsUI.scss';
import ScrollBar from '~/components/ScrollBar';
const cx = className.bind(styles);
const $ = document.querySelector.bind(document);
function TabsUI({
    tabs,
    className,
    children,
    scrollBar = true,
    tabItemStyle,
    tabPaneHeight,
    tabContentPadding,
    index = 0,
}) {
    const [currentIndex, setCurrentIndex] = useState(index);
    const [tabActive, setTabActive] = useState('');
    const [lineLeft, setLineLeft] = useState('');
    const [lineWidth, setLineWidth] = useState('');
    useEffect(() => {
        setTabActive($(`${className !== undefined ? `.${className}` : ''}.tab-item.active`));
    }, [currentIndex]);
    useEffect(() => {
        setLineLeft(tabActive.offsetLeft + 'px');
        setLineWidth(tabActive.offsetWidth + 'px');
    }, [currentIndex, tabActive]);
    useEffect(() => {
        setCurrentIndex(index);
    }, [index]);
    const handleClick = (e, index) => {
        setTabActive(e.target.closest(`${className !== undefined ? `.${className}` : ''}.tab-item:not(.active)`));
        setLineLeft(tabActive.offsetLeft + 'px');
        setLineWidth(tabActive.offsetWidth + 'px');
        setCurrentIndex(index);
    };
    return (
        <div className={className}>
            <div className={cx('tabs', 'flex-m')}>
                {tabs.map((item, index) => (
                    <div
                        className={cx(`${className} tab-item`, index === currentIndex && 'active')}
                        onClick={(e) => handleClick(e, index)}
                        key={index}
                        style={tabItemStyle}
                    >
                        <i className={cx('tab-icon', item.icon)} style={tabItemStyle}></i>
                        {item.label}
                    </div>
                ))}
                <div className={cx('line')} style={{ left: lineLeft, width: lineWidth }}></div>
            </div>

            <div className={cx('tab-content')} style={{ padding: tabContentPadding }}>
                {children.length !== undefined ? (
                    children.map((item, index) => (
                        <div
                            key={index}
                            className={cx('tab-pane', index === currentIndex && 'active')}
                            style={{ height: tabPaneHeight }}
                        >
                            {scrollBar ? (
                                <ScrollBar>
                                    <div className="p-r-20">{item}</div>
                                </ScrollBar>
                            ) : (
                                item
                            )}
                        </div>
                    ))
                ) : (
                    <div key={index} className={cx('tab-pane', 'active')} style={{ height: tabPaneHeight }}>
                        {scrollBar ? (
                            <ScrollBar>
                                <div className="p-r-20">{children}</div>
                            </ScrollBar>
                        ) : (
                            children
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default TabsUI;
