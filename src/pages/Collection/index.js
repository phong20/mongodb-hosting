import CreateItem from '~/components/CreateItem';
import { useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Input from '~/components/Input';
import axios from 'axios';
function Collection() {
    const [list, setlist] = useState([]);
    const rootDir = localStorage.getItem('rootDir');
    const userID = localStorage.getItem('userID');
    const [getCLT, setGetCLT] = useState(false);
    const [cltName, setCLTName] = useState('');
    const { state } = useLocation();
    const { id, dir } = state;
    const visibleClick = () => {
        setCLTName('');
    };
    const creatCLTHandle = () => {
        axios
            .post('http://localhost/mongodb-hosting/backend/action/', {
                rootDir: rootDir,
                userID: userID,
                dbID: id,
                dir: dir,
                cltName: cltName,
                type: 'createclt',
            })
            .then(function (response) {
                if (response.data.success) {
                    setGetCLT(!getCLT);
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
                dbDir: dir,
                cltID: id,
                type: 'deleteclt',
            })
            .then(function (response) {
                if (response.data.success) {
                    setGetCLT(!getCLT);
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
                dir: dir,
                type: 'getallclt',
            })
            .then(function (response) {
                setlist(response.data);
            })
            .catch(function (error) {
                console.log(error);
            });
    }, [getCLT]);
    return (
        <div className="Collection-container">
            <CreateItem
                onDeleteClick={deleteHandle}
                ModalTitle="Create Collection"
                ModalBtnTitle="Create Collection"
                ModalVisibleClick={visibleClick}
                disableBtn={cltName.length === 0}
                ModalCreateClick={creatCLTHandle}
                ModalContentSytle={{ minHeight: '250px' }}
                list={list}
                href="/document"
                title="Create collection"
            >
                <Input
                    type="text"
                    placeholder="Type collection name"
                    icon="fa-light fa-database"
                    title="Collection Name"
                    value={cltName}
                    onChange={(e) => setCLTName(e.target.value)}
                />
            </CreateItem>
        </div>
    );
}

export default Collection;
