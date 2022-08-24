function Checkbox(props) {
    return (
        <div>
            <div className={props.className || 'm-t-20'}>
                <input type="checkbox" className="m-r-5" />
                <span className={props.titleClassName} style={props.titleStyle}>
                    {props.title}
                </span>
            </div>
            <span className="fs-13 m-l-20 op-0-6">{props.description}</span>
        </div>
    );
}

export default Checkbox;
