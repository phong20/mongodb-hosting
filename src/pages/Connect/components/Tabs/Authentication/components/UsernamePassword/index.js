import Button from '~/pages/Connect/components/Button';
import Input from '~/pages/Connect/components/Input';
function UsernamePassword() {
    return (
        <div>
            <Input className="m-t-10" title="Username" width="100%" />
            <Input className="m-t-10" title="Password" width="100%" />
            <Input className="m-t-10" title="Authentication Database" width="100%" />
            <div className="m-t-20">
                <span className="fs-14 fw-700">Authentication Mechanism</span>
                <br />
                <div className="m-t-5">
                    <Button title="Default" padding="18px 60px" />
                    <Button title="SCRAM-SHA-1" padding="18px 60px" />
                    <Button title="SCRAM-SHA-256" padding="18px 60px" />
                </div>
            </div>
        </div>
    );
}

export default UsernamePassword;
