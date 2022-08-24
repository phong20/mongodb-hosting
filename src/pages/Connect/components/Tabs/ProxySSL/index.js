import Button from '../../Button';
function ProxySSL() {
    return (
        <div className="ProxySSL-contaner">
            <Button title="None" />
            <Button title="SSL with Password" />
            <Button title="SSL with Identity File" />
            <Button title="Socks5" />
        </div>
    );
}

export default ProxySSL;
