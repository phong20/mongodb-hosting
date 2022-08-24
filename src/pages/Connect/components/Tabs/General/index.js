import { useState } from 'react';
import CircleButton from '~/components/CircleButton';
import connectType from './connectType';
import { RenderButtonList } from '../../Button';
import Checkbox from '../../Checkbox';
import Input from '../../Input';
function General() {
    const [uri, setUri] = useState('localhost:27017');
    return (
        <div className="general-container">
            <span className="fw-700">Connection String Scheme</span>
            <div className="m-t-10">
                <RenderButtonList list={connectType} onClick={(item, index) => setUri(item.uri)} padding="18px 60px" />
                <div className="m-t-5 fs-13 lh-1-3 op-0-6">
                    Standard Connection String Format. The standard format of the MongoDB connection URI is used to
                    connect to a MongoDB deployment: standalone, replica set, or a sharded cluster.
                </div>
            </div>
            <Input title="Host" value={uri} onChange={(e) => setUri(e.target.value)} width={300}>
                <CircleButton className="m-l-5" fontSize={13} icon="fa-solid fa-plus" />
            </Input>
            <Checkbox
                title="Direct Connection"
                description="Specifies whether to force dispatch all operations to the specified host."
            />
        </div>
    );
}

export default General;
