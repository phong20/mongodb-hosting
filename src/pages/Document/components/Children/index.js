import classNames from 'classnames/bind';
import style from './Children.module.scss';
import TabsUI from '~/components/TabsUI';
import tabList from './tabList';
import { useLocation, useNavigate } from 'react-router-dom';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import { Documents, ExplainPlan, Indexes, Schema, Validation } from '../Tabs';
import { useState, useEffect } from 'react';
import axios from 'axios';
const cx = classNames.bind(style);
function Children({ className }) {
    const { state } = useLocation();
    const { id, dir, dbDir, dbID } = state;
    const navigate = useNavigate();
    const [collection, setCollection] = useState({});
    const [info, setInfo] = useState([]);
    const [dbName, setDBName] = useState('');
    const [cltName, setCLTName] = useState('');
    const rootDir = localStorage.getItem('rootDir');
    const TippyTitle = ({}) => {
        return (
            <div className={cx('tippy-title')}>
                {info.length !== 0 &&
                    info.map((item, index) => (
                        <div key={index} className="flex-m">
                            <span>{item.title}</span>
                            <span>{item.value}</span>
                        </div>
                    ))}
            </div>
        );
    };
    useEffect(() => {
        axios
            .post('http://localhost/mongodb-hosting/backend/action/', {
                rootDir: rootDir,
                dir: dbDir,
                id: id,
                type: 'getclt',
            })
            .then(function (response) {
                setCLTName(response.data.name);
                setCollection(response.data);
                setInfo(response.data.info);
                axios
                    .post('http://localhost/mongodb-hosting/backend/action/', {
                        rootDir: rootDir,
                        id: response.data.dbID,
                        type: 'getdb',
                    })
                    .then(function (response) {
                        setDBName(response.data.name);
                    })
                    .catch(function (error) {
                        console.log(error);
                    });
            })
            .catch(function (error) {
                console.log(error);
            });
    }, []);
    return (
        <div className="content">
            <div className={cx('collection-header', 'Header_header__sXlor')}>
                <div className="Header_header-left__MpTuJ">
                    <a onClick={() => navigate('/collection', { state: { id: dbID, dir: dbDir } })}>{dbName}</a>
                    <span>.{cltName}</span>
                </div>
                <Tippy content={<TippyTitle />}>
                    <div className="Header_header-right__0vFHG">
                        <div className={cx('colection-statistics')}>
                            <div className="flex-c-m">
                                <div>{collection.totalDocument}</div>
                            </div>
                            <span>Documents</span>
                        </div>
                        <div className={cx('colection-statistics')}>
                            <div className="flex-c-m">
                                <div>{collection.indexes}</div>
                            </div>
                            <span>Indexes</span>
                        </div>
                    </div>
                </Tippy>
            </div>
            <TabsUI className={className} fontSize={18} tabs={tabList} tabPaneHeight="51vh">
                <Documents cltName={cltName} />
                <ExplainPlan />
                <Indexes />
                <Schema />
                <Validation />
            </TabsUI>
        </div>
    );
}

export default Children;
