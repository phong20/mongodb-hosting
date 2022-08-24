import classNames from 'classnames/bind';
import styles from './Documents.module.scss';
import Modal from '~/components/Modal';
import CircleButton from '~/components/CircleButton';
import { useEffect, useRef, useState } from 'react';
import CustomEditor from '~/components/CustomEditor';
import Table from './components/Table';
import Tippy from '@tippyjs/react';
import axios from 'axios';
import Lottie from 'react-lottie-player';
import lotteJson from '~/assets/animations/no-data.json';
import { useLocation } from 'react-router-dom';
import Item from './components/Item';
import TabsUI from '../../../../../components/TabsUI';
const cx = classNames.bind(styles);
function Documents({ cltName }) {
    // const [files, setFiles] = useState("");

    // const handleChange = e => {
    //   const fileReader = new FileReader();
    //   fileReader.readAsText(e.target.files[0], "UTF-8");
    //   fileReader.onload = e => {
    //     console.log("e.target.result", e.target.result);
    //     setFiles(e.target.result);
    //   };
    // };
    // const ajv = new Ajv({ allErrors: true, verbose: true });
    const { state } = useLocation();
    const { id, dir, dbDir, dbID } = state;
    const rootDir = localStorage.getItem('rootDir');
    const userID = localStorage.getItem('userID');
    const [isClicked, setIsClicked] = useState(false);
    const [isVisible, setVisible] = useState(false);
    const [isModalVisible, setModalVisible] = useState(false);
    const [isImportModalVisible, setImportModalVisible] = useState(false);
    const [getDMT, setGetDMT] = useState(false);
    const [display, setDisplay] = useState('tree-display');
    const [data, setData] = useState([]);
    const [tbData, setTBData] = useState([]);
    const [defaultJson, setDefaultJson] = useState({});
    const [json, setJson] = useState(defaultJson);
    const [tab, setTab] = useState([]);
    const [child, setChild] = useState([]);
    const [tabIndex, setTabIndex] = useState(0);
    const visibleClick = () => {
        setModalVisible(false);
        setImportModalVisible(false);
    };
    useEffect(() => {
        if (cltName.length !== 0) {
            const tabItem = { label: cltName, icon: 'fa-light fa-warehouse' };
            setTab([tabItem]);
        }
    }, [cltName]);
    useEffect(() => {
        if (tbData.length !== 0) {
            setChild([
                ...child,
                <Table
                    className="m-t-15"
                    data={tbData}
                    onDeleteClick={(dmtID) => deleteHandleClick(dmtID)}
                    onExpandClick={(keys, data) => {
                        setTBData(data);
                        setTab([...tab, { label: keys, icon: 'fa-light fa-warehouse' }]);
                    }}
                />,
            ]);
        }
    }, [tbData]);
    useEffect(() => {
        axios
            .post('http://localhost/mongodb-hosting/backend/action/', {
                rootDir: rootDir,
                dbDir: dbDir,
                cltDir: dir,
                type: 'getalldmt',
            })
            .then(function (response) {
                setData(response.data);
            })
            .catch(function (error) {
                console.log(error);
            });
        axios
            .post('http://localhost/mongodb-hosting/backend/action/', {
                type: 'getdefaulddmt',
            })
            .then(function (response) {
                setDefaultJson(JSON.stringify(response.data));
            })
            .catch(function (error) {
                console.log(error);
            });
    }, [getDMT]);
    const insertDocument = () => {
        axios
            .post('http://localhost/mongodb-hosting/backend/action/', {
                rootDir: rootDir,
                dbDir: dbDir,
                cltDir: dir,
                userID: userID,
                dbID: dbID,
                cltID: id,
                data: json,
                type: 'insertdmt',
            })
            .then(function (response) {
                console.log(response);
                if (response.data.success) setGetDMT(!getDMT);
            })
            .catch(function (error) {
                console.log(error);
            });
    };
    const displayHandle = (e, className) => {
        let notActiveclass = `.${className} .Documents_display-btn__BpGRb`;
        let activeClass = 'Documents_active__2fobz';
        document.querySelector(notActiveclass + '.' + activeClass).classList.remove(activeClass);
        e.target.closest(notActiveclass).classList.add(activeClass);
    };
    const editHandleClick = (dmtID, document) => {
        axios
            .post('http://localhost/mongodb-hosting/backend/action/', {
                rootDir: rootDir,
                dbDir: dbDir,
                cltDir: dir,
                dmtID: dmtID,
                data: document,
                type: 'updatedmt',
            })
            .then(function (response) {
                if (response.data.success) setGetDMT(!getDMT);
            })
            .catch(function (error) {
                console.log(error);
            });
    };
    const deleteHandleClick = (dmtID) => {
        axios
            .post('http://localhost/mongodb-hosting/backend/action/', {
                rootDir: rootDir,
                dbDir: dbDir,
                cltDir: dir,
                dmtID: dmtID,
                dbID: dbID,
                type: 'deletedmt',
            })
            .then(function (response) {
                if (response.data.success) setGetDMT(!getDMT);
            })
            .catch(function (error) {
                console.log(error);
            });
    };
    return (
        <div className="document-container">
            <div className="Header_header__sXlor">
                <div className="Header_header-left__MpTuJ">
                    <div className={cx('document-search', 'flex-m', { 'is-collapse': isClicked })}>
                        <button className={cx('search-btn', 'flex-m')}>
                            <CircleButton
                                className="m-r-7 fs-13"
                                icon="fa-solid fa-circle-info"
                                width="10px"
                                height="10px"
                                onClick={() => window.open('https://docs.mongodb.com/compass/current/query/filter/')}
                            />
                            FILTER
                        </button>
                        <input type="text" placeholder="{ field : 'value' }" />
                        <button className={cx('option-btn', 'flex-m')} onClick={() => setIsClicked(!isClicked)}>
                            <i className="fa-solid fa-caret-right"></i>
                            OPTIONS
                        </button>
                    </div>
                </div>
                <div className="Header_header-right__0vFHG">
                    <button className={cx('action-btn', 'find-btn', 'nav-btn')}>Find</button>
                    <button className={cx('action-btn', 'reset-btn', 'nav-btn', 'disable')}>Reset</button>
                    <button className={cx('action-btn', 'history-btn', 'nav-btn')}>
                        <i className="fa-solid fa-clock-rotate-left"></i>
                    </button>
                    <button className={cx('action-btn', 'menu-btn', 'nav-btn')}>
                        <i className="fa-solid fa-ellipsis"></i>
                    </button>
                </div>
            </div>
            <div className="Header_header__sXlor m-t-20">
                <div className={cx('Header_header-left__MpTuJ', 'action-left')}>
                    <div
                        className={cx('add-data')}
                        onClick={(e) => {
                            if (!e.target.closest('.Documents_option-item__tY5jW')) {
                                setVisible(!isVisible);
                            }
                        }}
                    >
                        <button className={cx('add-btn', 'nav-btn')}>
                            <i className="fa-solid fa-download"></i>
                            ADD DATA
                            <i className="fa-solid fa-sort-down fs-13 m-b-7"></i>
                        </button>
                        {isVisible && (
                            <div className={cx('add-option')}>
                                <div className={cx('option-list')}>
                                    <div
                                        className={cx('option-item')}
                                        onClick={() => {
                                            setImportModalVisible(true);
                                            setVisible(false);
                                        }}
                                    >
                                        <i className="fa-solid fa-file-download"></i>
                                        Import File
                                    </div>
                                    <div
                                        className={cx('option-item')}
                                        onClick={() => {
                                            setModalVisible(true);
                                            setVisible(false);
                                        }}
                                    >
                                        <i className="fa-solid fa-calendar-download"></i>
                                        Insert Document
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <Tippy content={<span className="fs-13">Export Collection</span>}>
                        <button className={cx('export-btn', 'nav-btn')}>
                            <i className="fa-solid fa-upload"></i>
                        </button>
                    </Tippy>
                    <span>View</span>
                    <div className={cx('display-data', 'collection-display')}>
                        <button
                            className={cx('display-btn', 'active')}
                            onClick={(e) => {
                                setDisplay('tree-display');
                                displayHandle(e, 'collection-display');
                            }}
                        >
                            <i className="fa-thin fa-chart-simple-horizontal"></i>
                        </button>
                        <button
                            className={cx('display-btn')}
                            onClick={(e) => {
                                setDisplay('json-display');
                                displayHandle(e, 'collection-display');
                            }}
                        >
                            <i className="fa-thin fa-brackets-curly"></i>
                        </button>
                        <button
                            className={cx('display-btn')}
                            onClick={(e) => {
                                setDisplay('table-display');
                                displayHandle(e, 'collection-display');
                            }}
                        >
                            <i className="fa-light fa-table-list"></i>
                        </button>
                    </div>
                </div>
                <div className="Header_header-right__0vFHG"></div>
            </div>
            <div className={cx('main-data')}>
                {data.length === 0 ? (
                    <div className={cx('nodata-container')}>
                        <div className={cx('content')}>
                            <Lottie loop animationData={lotteJson} play className={cx('nodata-animation')} />
                            <button className={cx('upload-data')} onClick={() => setImportModalVisible(true)}>
                                <input type="file" />
                                Import Data
                            </button>
                        </div>
                    </div>
                ) : display === 'table-display' ? (
                    <TabsUI
                        className="table-data"
                        tabs={tab}
                        tabItemStyle={{ fontSize: '18px' }}
                        tabContentPadding="5px 0"
                        index={tabIndex}
                    >
                        <Table
                            className="m-t-15"
                            data={data}
                            onDeleteClick={(dmtID) => deleteHandleClick(dmtID)}
                            onExpandClick={(keys, data) => {
                                setTabIndex(tabIndex + 1);
                                setTBData(data);
                                setTab([...tab, { label: keys, icon: 'fa-light fa-warehouse' }]);
                            }}
                        />
                        {child}
                    </TabsUI>
                ) : (
                    data.map((item, index) => (
                        <Item
                            key={index}
                            className="m-t-15"
                            data={item.data}
                            onEditClick={(document) => editHandleClick(item.dmtID, document)}
                            onDeleteClick={() => deleteHandleClick(item.dmtID)}
                            display={display}
                            onCloneClick={() => {
                                setJson(item.data);
                                setModalVisible(true);
                            }}
                        ></Item>
                    ))
                )}
            </div>
            {isImportModalVisible && (
                <Modal
                    title="Import To Collection Test.ABC"
                    btnTitle="IMPORT"
                    visibleClick={visibleClick}
                    disable={true}
                ></Modal>
            )}
            {isModalVisible && (
                <div
                    className={cx('editor')}
                    onClick={(e) => !e.target.closest('.Documents_editor-container__dUUg3') && modalClick()}
                >
                    <div className={cx('editor-container')}>
                        <button className={cx('close-btn')} onClick={visibleClick}>
                            <i className="icon ic-close"></i>
                        </button>
                        <CustomEditor defaultValue={defaultJson} onChange={(value) => setJson(value)} />
                        <div className={cx('action-container')}>
                            <button className={cx('action-btn', 'nav-btn', 'cancel-btn')} onClick={visibleClick}>
                                Cancel
                            </button>
                            <button
                                className={cx('action-btn', 'nav-btn', 'insert-btn')}
                                onClick={() => {
                                    insertDocument();
                                    visibleClick();
                                }}
                            >
                                Insert
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Documents;
