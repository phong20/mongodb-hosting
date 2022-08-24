function Icon({ text, type }) {
    return (
        <div className="flex-m">
            <span style={{ display: 'inline-block', cursor: 'pointer', fontWeight: 'bold', color: 'rgb(26, 25, 26)' }}>
                {type === 'object' ? '{' : '['}
            </span>
            <div
                className="node-ellipsis"
                style={{
                    display: 'inline-block',
                    color: 'rgb(243, 100, 51)',
                    fontSize: '18px',
                    lineHeight: '10px',
                    cursor: 'pointer',
                }}
            >
                ...
            </div>
            <span
                style={{
                    display: 'inline-block',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    color: 'rgb(26, 25, 26)',
                    paddingLeft: '0px',
                }}
            >
                {type === 'object' ? '}' : ']'}
            </span>
            <span className="m-l-10">{text}</span>
        </div>
    );
}

export default Icon;
