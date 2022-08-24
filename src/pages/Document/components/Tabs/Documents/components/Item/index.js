import classNames from 'classnames/bind';
import { useState } from 'react';
import { JSONEditor } from '~/components/CustomEditor/components/json-editor';
import JSONEditorReact from './components/JSONEditorReact';
import JsonViewer from 'react-json-view';
import styles from './Item.module.scss';
import Tippy from '@tippyjs/react';
const cx = classNames.bind(styles);
function Item({ className, onEditClick, onCloneClick, onDeleteClick, display, data }) {
    const [visible, setVisible] = useState(false);
    const [comfirmVisible, setComfirmVisible] = useState(false);
    const [edit, setEdit] = useState(false);
    const [mode, setMode] = useState('view');
    const defaultJson = JSON.stringify(data);
    const [document, setDocument] = useState(defaultJson);
    return (
        <div
            className={cx('item', className)}
            onMouseMove={() => setVisible(true)}
            onMouseLeave={() => setVisible(false)}
        >
            {display === 'tree-display' && (
                <div>
                    <JSONEditorReact
                        json={JSON.parse(defaultJson)}
                        onChangeJSON={(json) => setDocument(JSON.stringify(json))}
                        mode={mode}
                    />
                </div>
            )}
            {display === 'json-display' && (
                <div className={cx('json-display')}>
                    {edit ? (
                        <div className={cx('editor')}>
                            <JSONEditor
                                errorMesseageBarHeight="0"
                                path="input_json.json"
                                defaultValue={defaultJson}
                                onChange={(value) => setDocument(value)}
                            />
                        </div>
                    ) : (
                        <JsonViewer
                            name={false}
                            collapsed={1}
                            onEdit={(edit) => onEditClick(JSON.stringify(edit.updated_src))}
                            onAdd={(add) => onEditClick(JSON.stringify(add.updated_src))}
                            onDelete={(del) => onEditClick(JSON.stringify(del.updated_src))}
                            theme="google:inverted"
                            src={data}
                        />
                    )}
                </div>
            )}
            {visible && (
                <div className={cx('action-container')}>
                    <Tippy content={<span className="fs-12">Edit</span>}>
                        <button
                            className={cx('action-btn')}
                            onClick={() => {
                                if (display === 'tree-display') {
                                    setMode('tree');
                                }
                                if (display === 'json-display') {
                                    setEdit(true);
                                }
                                setComfirmVisible(true);
                            }}
                        >
                            <i className="fa-solid fa-pencil-alt"></i>
                        </button>
                    </Tippy>
                    <Tippy content={<span className="fs-12">Copy</span>}>
                        <button className={cx('action-btn')} onClick={() => navigator.clipboard.writeText(document)}>
                            <i className="fa-solid fa-copy"></i>
                        </button>
                    </Tippy>
                    <Tippy content={<span className="fs-12">Clone</span>}>
                        <button className={cx('action-btn')} onClick={onCloneClick}>
                            <i className="fa-solid fa-clone"></i>
                        </button>
                    </Tippy>
                    <Tippy content={<span className="fs-12">Delete</span>}>
                        <button className={cx('action-btn')} onClick={onDeleteClick}>
                            <i className="fa-solid fa-trash"></i>
                        </button>
                    </Tippy>
                </div>
            )}
            {comfirmVisible && (
                <div className={cx('comfirm-container')}>
                    <div className={cx('comfirm-content', 'm-t-15')}>
                        <button
                            className={cx('comfirm-btn', 'cancel-btn')}
                            onClick={() => {
                                setComfirmVisible(false);
                                setEdit(false);
                                setMode('view');
                            }}
                        >
                            CANCEL
                        </button>
                        <button
                            className={cx('comfirm-btn', 'replace-btn')}
                            onClick={() => {
                                if (display === 'tree-display') {
                                    setMode('view');
                                }
                                if (display === 'json-display') {
                                    setEdit(false);
                                }
                                setComfirmVisible(false);
                                onEditClick(document);
                            }}
                        >
                            REPLACE
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Item;
