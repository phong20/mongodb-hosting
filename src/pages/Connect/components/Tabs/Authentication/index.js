import { useState } from 'react';
import { RenderButtonList } from '../../Button';
import AuthenticationList from './AuthenticationList';
function Authentication() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const Components = AuthenticationList[currentIndex].components;
    return (
        <div className="Authentication-contaner" style={{ paddingRight: '210px' }}>
            <span className="fs-14 fw-700">Authentication Method</span>
            <br />
            <div className="m-t-5">
                <RenderButtonList list={AuthenticationList} onClick={(item, index) => setCurrentIndex(index)} />
            </div>
            {AuthenticationList[currentIndex].components !== undefined && <Components />}
        </div>
    );
}

export default Authentication;
