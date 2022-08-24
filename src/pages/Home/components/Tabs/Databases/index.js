import { useEffect, useState } from 'react';
import CreateItem from '~/components/CreateItem';
import Input from '~/components/Input';
import axios from 'axios';
function Databases() {
    const [list, setlist] = useState([]);
    const rootDir = localStorage.getItem('rootDir');
    const userID = localStorage.getItem('userID');
    const [getDB, setGetDB] = useState(false);
    const [dbName, setDBName] = useState('');
    const [cltName, setCLTName] = useState('');
    const visibleClick = () => {
        setDBName('');
        setCLTName('');
    };
    const creatDBHandle = () => {
        axios
            .post('http://localhost/mongodb-hosting/backend/action/', {
                userID: userID,
                dbName: dbName,
                cltName: cltName,
                rootDir: rootDir,
                type: 'createdb',
            })
            .then(function (response) {
                if (response.data.success) {
                    setGetDB(!getDB);
                }
            })
            .catch(function (error) {
                console.log(error);
            });
    };
    const deleteHandle = (id) => {
        axios
            .post('http://localhost/mongodb-hosting/backend/action/', {
                rootDir: rootDir,
                dbID: id,
                type: 'deletedb',
            })
            .then(function (response) {
                if (response.data.success) {
                    setGetDB(!getDB);
                }
            })
            .catch(function (error) {
                console.log(error);
            });
    };
    useEffect(() => {
        axios
            .post('http://localhost/mongodb-hosting/backend/action/', {
                rootDir: rootDir,
                type: 'getalldb',
            })
            .then(function (response) {
                setlist(response.data);
            })
            .catch(function (error) {
                console.log(error);
            });
    }, [getDB]);
    return (
        <div className="database-container">
            <CreateItem
                onDeleteClick={deleteHandle}
                ModalTitle="Create Database"
                ModalBtnTitle="Create Database"
                ModalVisibleClick={visibleClick}
                disableBtn={dbName.length === 0 || cltName.length === 0}
                ModalCreateClick={creatDBHandle}
                list={list}
                href="/collection"
                title="Create database"
            >
                <Input
                    type="text"
                    placeholder="Type database name"
                    icon="fa-light fa-database"
                    title="Database Name"
                    value={dbName}
                    onChange={(e) => setDBName(e.target.value)}
                />
                <Input
                    type="text"
                    placeholder="Type collection name"
                    icon="fa-light fa-table-list"
                    title="Collection Name"
                    value={cltName}
                    onChange={(e) => setCLTName(e.target.value)}
                />
            </CreateItem>
        </div>
    );
}

export default Databases;
