import className from 'classnames/bind';
import styles from './TLSSSL.module.scss';
import CircleButton from '~/components/CircleButton';
import Input from '../../Input';
import Checkbox from '../../Checkbox';
const cx = className.bind(styles);
function TLSSSL() {
    return (
        <div className={cx('TLSSSL-container')}>
            <div className="flex-m">
                <span className="fs-14 fw-700 ">SSL/TLS Connection</span>
                <CircleButton className="m-l-4 fs-13" icon="fa-solid fa-circle-info" />
            </div>
            <div className="flex-m">
                <button className={cx('TLSSSL-btn', 'm-r-10')}>Default</button>
                <button className={cx('TLSSSL-btn', 'm-r-10')}>On</button>
                <button className={cx('TLSSSL-btn', 'm-r-10')}>Off</button>
            </div>
            <div className="m-t-20 lh-1-3">
                <div className="flex-t flex-sb">
                    <div>
                        <span className="fs-15">Certificate Authority (.pem)</span>
                        <br />
                        <span className="fs-12 op-0-6">Optional</span>
                        <br />
                        <a className="NoResult_visit-docs__SEs-j fs-12">Learn More</a>
                    </div>
                    <button className={cx('flex-m', 'select-file')}>
                        <i className="m-r-10 fa-thin fa-database"></i>
                        <span>Select a file</span>
                    </button>
                </div>
                <div className="flex-m m-t-15">
                    <input type="checkbox" />
                    <span className="fs-14 m-l-5 fw-700">Use System Certificate Authority</span>
                </div>
                <span className="fs-14 op-0-6 m-l-19">Use the operating system’s Certificate Authority store.</span>
                <div className="flex-t flex-sb m-t-15">
                    <div>
                        <span className="fs-15">Client Certificate and Key (.pem)</span>
                        <br />
                        <span className="fs-12 op-0-6">Optional (required with X.509 auth)</span>
                        <br />
                        <a className="NoResult_visit-docs__SEs-j fs-12">Learn More</a>
                    </div>
                    <button className={cx('flex-m', 'select-file')}>
                        <i className="m-r-10 fa-thin fa-database"></i>
                        <span>Select a file</span>
                    </button>
                </div>
                <div className="m-t-10">
                    <span className="fs-14 fw-700">Client Key Password</span>
                    <Input className="m-t-5" />
                </div>
                <Checkbox
                    title="tlsInsecure"
                    description="This includes tlsAllowInvalidHostnames and tlsAllowInvalidCertificates."
                />
                <Checkbox
                    title="tlsAllowInvalidHostnames"
                    description="Disable the validation of the hostnames in the certificate presented by the mongod/mongos instance."
                />
                <Checkbox
                    title="tlsAllowInvalidCertificates"
                    description="Disable the validation of the server certificates."
                />
            </div>
        </div>
    );
}

export default TLSSSL;
