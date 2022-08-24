import Input from '~/pages/Connect/components/Input';
function AWSIAM() {
    return (
        <div className="m-t-10">
            <Input title="AWS Access Key Id" width="100%" />
            <Input title="AWS Secret Access Key" width="100%" />
            <Input title="AWS Session Token" width="100%" />
        </div>
    );
}

export default AWSIAM;
