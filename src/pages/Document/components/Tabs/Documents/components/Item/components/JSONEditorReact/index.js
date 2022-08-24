import React, { Component } from 'react';
import JSONEditor from 'jsoneditor';
import 'jsoneditor/dist/jsoneditor.css';
import './jsoneditor.scss';
export default class JSONEditorReact extends Component {
    componentDidMount() {
        const options = {
            mode: this.props.mode,
            onChangeJSON: this.props.onChangeJSON,
        };

        this.jsoneditor = new JSONEditor(this.container, options);
        this.jsoneditor.set(this.props.json);
    }

    componentWillUnmount() {
        if (this.jsoneditor) {
            this.jsoneditor.destroy();
        }
    }

    componentDidUpdate() {
        this.jsoneditor.update(this.props.json);
        this.jsoneditor.setMode(this.props.mode);
    }

    render() {
        return <div className="jsoneditor-react-container" ref={(elem) => (this.container = elem)} />;
    }
}
