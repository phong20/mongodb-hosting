import Tippy from '@tippyjs/react';
import classNames from 'classnames/bind';
import { useEffect, useRef, useState } from 'react';
import CircleButton from '~/components/CircleButton';
import Icon from './components/Icon';
import styles from './Table.module.scss';
const cx = classNames.bind(styles);
function Table({ className, onExpandClick, onDeleteClick, data }) {
    console.log(data);
    const [key, setKey] = useState([]);
    const value = useRef();
    const DataType = {
        object({ text, keys, data }) {
            const [visible, setVisible] = useState(true);
            return (
                <div className="flex-m" onMouseMove={() => setVisible(true)} onMouseLeave={() => setVisible(false)}>
                    <Icon type="object" text={text} />
                    {visible && (
                        <CircleButton
                            onClick={() => onExpandClick(keys, data)}
                            icon="fa-solid fa-expand-alt"
                            style={{ position: 'absolute', marginLeft: '200px', fontSize: '13px' }}
                        />
                    )}
                </div>
            );
        },
        array({ text, keys, data }) {
            const [visible, setVisible] = useState(true);
            return (
                <div className="flex-m" onMouseMove={() => setVisible(true)} onMouseLeave={() => setVisible(false)}>
                    <Icon type="array" text={text} />
                    {visible && (
                        <CircleButton
                            onClick={() => onExpandClick(keys, data)}
                            icon="fa-solid fa-expand-alt"
                            style={{ position: 'absolute', marginLeft: '200px', fontSize: '13px' }}
                        />
                    )}
                </div>
            );
        },
    };
    useEffect(() => {
        data.map((item) => setKey([...new Set([...key, ...Object.keys(item.data)])]));
    }, []);
    return (
        <div className={cx('table-container', className)}>
            <div className={cx('row', 'flex-m')}>
                <div className={cx('colums')}>
                    <div className={cx('row', 'flex-m')}>
                        <div className={cx('colums')} style={{ width: (10 / (10 / 0.4)) * 100 }}></div>
                        <div className={cx('colums')} style={{ width: 10 * 100 }}>
                            <div className={cx('row', 'flex-m')}>
                                {key.map((item, index) => {
                                    return (
                                        <div className={cx('colums', 'c-3')} key={index}>
                                            <div className={cx('row', 'title')}>{item}</div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                    <div className={cx('row', 'flex-m')}>
                        <div className={cx('colums')} style={{ width: (10 / (10 / 0.4)) * 100 }}>
                            <div className={cx('row')}>
                                <div className={cx('colums')}>
                                    {data.map((item, index) => (
                                        <div className={cx('row')} key={index}>
                                            {index + 1}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className={cx('colums')} style={{ width: 10 * 100 }}>
                            {data.map((item, index) => {
                                value.current = item;
                                return (
                                    <div className={cx('row', 'flex-m')} key={index}>
                                        {key.map((item, index) => {
                                            const data = value.current;
                                            let type = typeof data.data[item];
                                            let val;
                                            if (item === '_id') {
                                                val = `Object('${data.data[item]['$oid']}')`;
                                            }
                                            if (type === 'object' && index !== 0 && !Array.isArray(data.data[item])) {
                                                const length = Object.keys(data.data[item]).length;
                                                const Component = DataType['object'];
                                                val = (
                                                    <Component
                                                        text={`${length !== 0 ? length : 'No'} fields`}
                                                        data={[
                                                            {
                                                                data: Object.assign(
                                                                    { _id: { $oid: data.data['_id']['$oid'] } },
                                                                    data.data[item],
                                                                ),
                                                            },
                                                        ]}
                                                        keys={item}
                                                    />
                                                );
                                            }
                                            if (Array.isArray(data.data[item])) {
                                                const length = data.data[item].length;
                                                const Component = DataType['array'];
                                                console.log(data.data[item]);
                                                val = (
                                                    <Component
                                                        text={`${length !== 0 ? length : 'No'} fields`}
                                                        data={[
                                                            {
                                                                data: Object.assign(
                                                                    { _id: { $oid: data.data['_id']['$oid'] } },
                                                                    { a: data.data[item] },
                                                                ),
                                                            },
                                                        ]}
                                                        keys={item}
                                                    />
                                                );
                                            }
                                            if (type === 'string') {
                                                val = `"${data.data[item]}"`;
                                            }
                                            if (type === 'number') {
                                                val = data.data[item];
                                            }
                                            if (type === 'undefined') {
                                                val = 'No field';
                                            }
                                            return (
                                                <div
                                                    className={cx(
                                                        'colums',
                                                        'c-3',
                                                        { 'id-row': item === '_id' },
                                                        { string: type === 'string' },
                                                        { object: type === 'object' },
                                                        { 'no-field': type === 'undefined' },
                                                    )}
                                                    key={index}
                                                >
                                                    <div className={cx('row')}>{val}</div>
                                                </div>
                                            );
                                        })}
                                        <div className={cx('action-container', 'c-2')}>
                                            <div className={cx('action-content')}>
                                                <Tippy content={<span className="fs-12">Edit</span>}>
                                                    <button className={cx('action-btn')}>
                                                        <i className="fa-solid fa-pencil-alt"></i>
                                                    </button>
                                                </Tippy>
                                                <Tippy content={<span className="fs-12">Copy</span>}>
                                                    <button
                                                        className={cx('action-btn')}
                                                        onClick={() =>
                                                            navigator.clipboard.writeText(
                                                                JSON.stringify(value.current.data),
                                                            )
                                                        }
                                                    >
                                                        <i className="fa-solid fa-copy"></i>
                                                    </button>
                                                </Tippy>
                                                <Tippy content={<span className="fs-12">Clone</span>}>
                                                    <button className={cx('action-btn')}>
                                                        <i className="fa-solid fa-clone"></i>
                                                    </button>
                                                </Tippy>
                                                <Tippy content={<span className="fs-12">Delete</span>}>
                                                    <button
                                                        className={cx('action-btn')}
                                                        onClick={() => onDeleteClick(value.current.dmtID)}
                                                    >
                                                        <i className="fa-solid fa-trash"></i>
                                                    </button>
                                                </Tippy>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Table;
