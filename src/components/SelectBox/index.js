import className from 'classnames/bind';
import styles from './SelectBox.module.scss';
import { useState } from 'react';
const cx = className.bind(styles);
function SelectBox({ selectItem, onClick }) {
    const [isVisible, setIsVisible] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [title, setTitle] = useState(selectItem[currentIndex].title);
    return (
        <button className={cx('select')} onClick={() => setIsVisible(!isVisible)} onBlur={() => setIsVisible(false)}>
            <div className={cx('select-box', { active: isVisible }, 'm-l-10', 'flex-m')}>
                <div className="flex-sb" style={{ width: '100%' }}>
                    <span className="fs-14">{title}</span>
                    <i className="fa-solid fa-sort-down fs-13"></i>
                </div>
            </div>
            {isVisible && (
                <div className={cx('select-item-container')}>
                    {selectItem.map((item, index) => {
                        return (
                            <div
                                key={index}
                                className={cx('select-item', { active: currentIndex === index })}
                                onClick={() => {
                                    setCurrentIndex(index);
                                    setTitle(item.title);
                                    onClick(item, index);
                                }}
                            >
                                <i className="fa-solid fa-check"></i>
                                <span className=" m-l-10">{item.title}</span>
                            </div>
                        );
                    })}
                </div>
            )}
        </button>
    );
}

export default SelectBox;
