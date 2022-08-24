import className from 'classnames/bind';
import styles from './CreateItem.module.scss';
import Modal from '~/components/Modal';
import SelectBox from '~/components/SelectBox';
import { useState, useEffect } from 'react';
import ScrollBar from '~/components/ScrollBar';
import List from './List';
// typeof myVar === 'string' || myVar instanceof String
const cx = className.bind(styles);
function CreateItem({
    title,
    ModalTitle,
    ModalBtnTitle,
    disableBtn,
    ModalVisibleClick,
    ModalCreateClick,
    ModalContentSytle,
    href,
    list,
    children,
    onDeleteClick,
}) {
    const [checked, setChecked] = useState(false);
    const [clicked, setClicked] = useState(false);
    const [Array, setArray] = useState(list);
    const [isVisible, setVisible] = useState(false);
    let sortList = [];
    useEffect(() => {
        setArray(list);
    }, [list, Array]);
    Array.length !== 0 &&
        Array[0].info.map((item, index) => {
            sortList.push({ title: item.title.replace(':', '') });
        });
    const handleSortClick = () => {
        // Array.sort(function (a, b) {
        //     console.log(a.info[index]);
        //     var keyA = a.info[index].value;
        //     var keyB = b.info[index].value;
        //     if (keyA < keyB) return 1;
        //     if (keyA > keyB) return -1;
        //     return 0;
        // });
    };
    return (
        <div className={cx('create-container')}>
            <div className={cx('create-header')}>
                <div className="Header_header__sXlor">
                    <div className="Header_header-left__MpTuJ">
                        <button
                            className={cx('create-header__btn')}
                            onClick={() => {
                                setVisible(true);
                            }}
                        >
                            {title}
                        </button>
                        {Array.length !== 0 && (
                            <div className="flex-m">
                                <span className="m-l-15">View</span>
                                <label className={cx('create-header__switch', 'm-l-10')}>
                                    <input type="checkbox" checked={checked} onChange={() => setChecked(!checked)} />
                                    <span className={cx('create-header__slider')}></span>
                                </label>
                            </div>
                        )}
                    </div>
                    {Array.length !== 0 && (
                        <div className="Header_header-right__0vFHG">
                            <span>Sort by</span>
                            <SelectBox selectItem={sortList} onClick={handleSortClick} />
                            <button
                                className={cx('sort-btn')}
                                onClick={() => {
                                    setClicked(!clicked);
                                    clicked ? Array.reverse() : Array.reverse();
                                }}
                            >
                                <i
                                    className={cx(
                                        { 'fa-solid fa-arrow-up-wide-short': !clicked },
                                        { 'fa-solid fa-arrow-down-short-wide': clicked },
                                    )}
                                ></i>
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <div className={cx('list')}>
                <ScrollBar>
                    {Array.length !== 0 && (
                        <List
                            className="p-r-20"
                            onDeleteClick={onDeleteClick}
                            href={href}
                            list={Array}
                            gridDisplay={checked}
                        />
                    )}
                </ScrollBar>
            </div>
            {isVisible && (
                <Modal
                    title={ModalTitle}
                    btnTitle={ModalBtnTitle}
                    disable={disableBtn}
                    contentStyle={ModalContentSytle}
                    visibleClick={() => {
                        setVisible(false);
                        ModalVisibleClick();
                    }}
                    createClick={ModalCreateClick}
                    children={children}
                >
                    {children}
                </Modal>
            )}
        </div>
    );
}

export default CreateItem;
