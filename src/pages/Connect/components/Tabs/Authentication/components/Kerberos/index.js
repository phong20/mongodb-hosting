import Input from '~/pages/Connect/components/Input';
import Button from '~/pages/Connect/components/Button';
import Checkbox from '~/pages/Connect/components/Checkbox';
function Kerberos() {
    return (
        <div>
            <Input className="m-t-10" title="Principal" width="100%" />
            <Input className="m-t-10" title="Service Name" width="100%" />
            <div className="m-t-10">
                <span className="fs-14 fw-700">Canonicalize Host Name</span>
                <br />
                <div className="m-t-5">
                    <Button title="None" padding="18px 60px" />
                    <Button title="Forward" padding="18px 60px" />
                    <Button title="Forward and reverse" padding="18px 60px" />
                </div>
            </div>
            <Input title="Service Realm" width="100%" />
            <Checkbox titleClassName="fs-14 op-0-8" title="Provide password directly" />
        </div>
    );
}

export default Kerberos;
