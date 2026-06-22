import React, { Component } from "react";
import { Icon, Switch, FormControlLabel, IconButton, withStyles } from "@material-ui/core";
import ReactDragListView from "react-drag-listview";
import { Table } from 'antd';
import CreationRule from './CreationRule';
import { Link } from "react-router-dom";

const IconSmall = withStyles(() => ({
    root: {
        fontSize: "1.5rem",
    }
}))(Icon);
class TableComponent extends Component {

    constructor(props) {
        super(props);

        this.state = {
            Checkbox1: true,
            Checkbox2: true,
            Checkbox3: true,
            Checkbox4: true,
            Checkbox5: true,
            data: [
                {
                    drag: <Link className="drag-handle" to="#"><Icon>drag_handle</Icon></Link>,
                    key: "1",
                    name: "Boran",
                    fieldType: "Text",
                    creationRule: <CreationRule />,
                    editRule: <CreationRule />,
                    action: <React.Fragment><IconButton aria-label="edit" size="small">
                        <IconSmall>edit</IconSmall>
                    </IconButton>
                        <FormControlLabel
                            control={<Switch color="primary" defaultChecked checked={this.Checkbox1} name="Checkbox1" onChange={this.handleChange} value="Checkbox1" />}
                            labelPlacement="start"
                            className="ml-0 mr-10"
                        />
                        <IconButton aria-label="delete" size="small">
                            <Icon>delete</Icon>
                        </IconButton>
                    </React.Fragment>
                },
                {
                    drag: <Link className="drag-handle" to="#"><Icon>drag_handle</Icon></Link>,
                    key: "2",
                    name: "JayChou",
                    fieldType: "Text",
                    creationRule: <CreationRule />,
                    editRule: <CreationRule />,
                    action: <React.Fragment><IconButton aria-label="edit" size="small">
                        <IconSmall>edit</IconSmall>
                    </IconButton>
                        <FormControlLabel
                            control={<Switch color="primary" defaultChecked checked={this.Checkbox2} name="Checkbox2" onChange={this.handleChange} value="Checkbox2" />}
                            labelPlacement="start"
                            className="ml-0 mr-10"
                        />
                        <IconButton aria-label="delete" size="small">
                            <Icon>delete</Icon>
                        </IconButton>
                    </React.Fragment>
                },
                {
                    drag: <Link className="drag-handle" to="#"><Icon>drag_handle</Icon></Link>,
                    key: "3",
                    name: "Lee",
                    fieldType: "Text",
                    creationRule: <CreationRule />,
                    editRule: <CreationRule />,
                    action: <React.Fragment><IconButton aria-label="edit" size="small">
                        <IconSmall>edit</IconSmall>
                    </IconButton>
                        <FormControlLabel
                            control={<Switch color="primary" defaultChecked checked={this.Checkbox3} name="Checkbox3" onChange={this.handleChange} value="Checkbox3" />}
                            labelPlacement="start"
                            className="ml-0 mr-10"
                        />
                        <IconButton aria-label="delete" size="small">
                            <Icon>delete</Icon>
                        </IconButton>
                    </React.Fragment>
                },
                {
                    drag: <Link className="drag-handle" to="#"><Icon>drag_handle</Icon></Link>,
                    key: "4",
                    name: "ChouTan",
                    fieldType: "Text",
                    creationRule: <CreationRule />,
                    editRule: <CreationRule />,
                    action: <React.Fragment><IconButton aria-label="edit" size="small">
                        <IconSmall>edit</IconSmall>
                    </IconButton>
                        <FormControlLabel
                            control={<Switch color="primary" defaultChecked checked={this.Checkbox4} name="Checkbox4" onChange={this.handleChange} value="Checkbox4" />}
                            labelPlacement="start"
                            className="ml-0 mr-10"
                        />
                        <IconButton aria-label="delete" size="small">
                            <Icon>delete</Icon>
                        </IconButton>
                    </React.Fragment>
                },
                {
                    drag: <Link className="drag-handle" to="#"><Icon>drag_handle</Icon></Link>,
                    key: "5",
                    name: "AiTing",
                    fieldType: "Text",
                    creationRule: <CreationRule />,
                    editRule: <CreationRule />,
                    action: <React.Fragment><IconButton aria-label="edit" size="small">
                        <IconSmall>edit</IconSmall>
                    </IconButton>
                        <FormControlLabel
                            control={<Switch color="primary" defaultChecked checked={this.Checkbox5} name="Checkbox5" onChange={this.handleChange} value="Checkbox5" />}
                            labelPlacement="start"
                            className="ml-0 mr-10"
                        />
                        <IconButton aria-label="delete" size="small">
                            <Icon>delete</Icon>
                        </IconButton>
                    </React.Fragment>
                }
            ]
        };

        this.creationRule = [
            {
                name: "Name",
                val: "1",
            },
            {
                name: "Read only",
                val: "2",
            },
            {
                name: "Required",
                val: "3",
            },
        ]

        this.columns = [
            {
                title: "",
                dataIndex: "drag",
                width: 50,
                onCell: () => {
                    return {
                        style: {
                            whiteSpace: 'nowrap',
                            maxWidth: 50,
                        }
                    }
                },
            },
            // {
            //     title: "Key",
            //     dataIndex: "key"
            // },
            {
                title: "Name",
                dataIndex: "name"
            },
            {
                title: "Field type",
                dataIndex: "fieldType"
            },
            {
                title: "Creation rules",
                dataIndex: "creationRule"
            },
            {
                title: "Edit rules",
                dataIndex: "editRule"
            },
            {
                title: "Actions",
                dataIndex: "action",
                width: 160,
                onCell: () => {
                    return {
                        style: {
                            whiteSpace: 'nowrap',
                            maxWidth: 160,
                            textAlign: 'right'
                        }
                    }
                },
            }
        ];

        const that = this;
        this.dragProps = {
            onDragEnd(fromIndex, toIndex) {
                const data = that.props.data.state.data;
                const item = data.splice(fromIndex, 1)[0];
                data.splice(toIndex, 0, item);
                // that.setState({
                //     data
                // });
                that.props.data.setState({
                    data
                })
            },
            handleSelector: "a"
        };
    }
    handleChange = event => {
        event.persist();
        if (event.target.type === 'checkbox') {
            this.setState({ [event.target.name]: event.target.checked });
        }
        else {
            this.setState({ [event.target.name]: event.target.value });
        }
    };
    render() {
        return (
            <React.Fragment>
                <ReactDragListView {...this.dragProps}>
                    <div className="table_width">
                        <Table
                            columns={this.columns}
                            pagination={false}
                            dataSource={this.props.data.state.data}
                        />
                    </div>
                </ReactDragListView>
            </React.Fragment>
        );
    }
}

export default TableComponent;
