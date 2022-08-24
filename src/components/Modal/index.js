import classNames from 'classnames/bind';
import { useEffect, useState } from 'react';
import styles from './Modal.module.scss';
const cx = classNames.bind(styles);
function Modal({ title, btnTitle, disable = true, contentStyle, visibleClick, createClick, children }) {
    return (
        <div
            className={cx('modal-create')}
            onClick={(e) => {
                if (!e.target.closest('.Modal_modal-container__dMOti')) {
                    visibleClick();
                }
            }}
        >
            <div className={cx('modal-container')}>
                <div className={cx('modal-content')}>
                    <button
                        className={cx('close-btn')}
                        onClick={() => {
                            visibleClick();
                        }}
                    >
                        <i className="icon ic-close"></i>
                    </button>
                    <h3 className={cx('title')}>{title}</h3>
                </div>
                <div className={cx('container')} style={contentStyle}>
                    <div className={cx('create-info')}>{children}</div>
                    <div className={cx('modal-action')}>
                        <button
                            className={cx('action-btn', 'cancel-btn')}
                            onClick={() => {
                                visibleClick();
                            }}
                        >
                            Cancel
                        </button>
                        <button
                            className={cx('action-btn', 'create-btn', { disable: disable })}
                            onClick={() => {
                                if (!disable) {
                                    visibleClick();
                                    createClick();
                                }
                            }}
                        >
                            {btnTitle}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Modal;
