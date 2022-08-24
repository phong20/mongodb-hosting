import Tab from '~/components/TabsUI/Tab.js';
import Children from './components/Children';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
function Document() {
    let tabItem = { label: 'Documents', icon: 'fa-solid fa-folder' };
    const [tabs] = useState([tabItem]);
    const [clx, setClx] = useState(`collection-content-${Math.floor(Math.floor(Math.random() * 1000 + 1))}`);
    const [child, setChild] = useState([]);
    const { state } = useLocation();
    const { id, dir, dbDir, dbID } = state;
    const [dbName, setDBName] = useState('');
    const [cltName, setCLTName] = useState('');
    const rootDir = localStorage.getItem('rootDir');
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
    useEffect(() => {
        setChild([...child, <Children className={clx} />]);
    }, [clx]);
    const handleClick = () => {
        setClx(`collection-content-${Math.floor(Math.floor(Math.random() * 1000 + 1))}`);
    };
    return (
        <div className="collection-container">
            <Tab
                title={`${dbName}.${cltName}`}
                tabs={tabs}
                scrollBar={false}
                onCreateClick={handleClick}
                tabItem={tabItem}
            >
                {child}
            </Tab>
        </div>
    );
}

export default Document;
