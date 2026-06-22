import React, { Component } from "react";
import { Button, Icon, withStyles, Card, } from "@material-ui/core";
import { default as MaterialGrid } from '@material-ui/core/Grid';
import {
    Grid,
    TableHeaderRow,
    Toolbar,
    VirtualTable,
    TableSelection,
    TableColumnVisibility,
} from '@devexpress/dx-react-grid-material-ui';
import {
    SortingState,
    SearchState,
    IntegratedFiltering,
    SelectionState,
    PagingState,
} from '@devexpress/dx-react-grid';

class ActionButton extends React.Component {

    render() {
        return (
            <React.Fragment>
                <Icon>edit</Icon>
                <Icon>delete</Icon>
            </React.Fragment>
        )
    }
}

class PipelineStages extends Component {
    state = {
        selection: []
    };

    render() {

        const columns = [
            {
                name: "userinfo",
                title: "Name"
            },
            {
                name: "stages",
                title: "Stages"
            },
            {
                name: "visibility",
                title: "Visibility"
            },
            {
                name: "opportunities",
                title: "Opportunities"
            },
            {
                name: "action",
                title: "Action"
            },
        ];

        const rows = [
            {
                userinfo: "Marketing (default)",
                stages: "5",
                visibility: "2 Teams",
                opportunities: "5",
                action: <ActionButton />,
            }, {
                userinfo: "Sales",
                stages: "4",
                visibility: "3 Teams",
                opportunities: "10",
                action: <ActionButton />,
            }, {
                userinfo: "Local",
                stages: "4",
                visibility: "3 Teams",
                opportunities: "10",
                action: <ActionButton />,
            }, {
                userinfo: "Digital marketing",
                stages: "4",
                visibility: "3 Teams",
                opportunities: "10",
                action: <ActionButton />,
            }, {
                userinfo: "Branding",
                stages: "4",
                visibility: "3 Teams",
                opportunities: "10",
                action: <ActionButton />,
            },
        ];
        const toolbarTemplate = params => {
            return (
                <div className="d-flex mt-16">
                    <MaterialGrid container justify="space-between">
                        <MaterialGrid>
                            <MaterialGrid container justify="space-between">
                                <MaterialGrid>
                                    <h3 className="ml-16">Projects</h3>
                                </MaterialGrid>
                            </MaterialGrid>
                        </MaterialGrid>
                        <MaterialGrid>
                        </MaterialGrid>
                    </MaterialGrid>
                    <div className="d-inline-block ml-8 mr-16">
                    <Button variant="contained" color="secondary" size="small" style={{ minWidth: 95 }}>
                                            Create New
                                        </Button>
                    </div>
                </div>
            );
        };
        return (
            <React.Fragment>
                <Card elevation={3} className="fixed_layout">
                    <div className="leads_list_table">
                        <Grid rows={rows} columns={columns}>
                            <SelectionState
                            // selection={this.state.selection}
                            // onSelectionChange={this.setSelection}
                            />
                            <VirtualTable />
                            <SearchState defaultValue="" />
                            <IntegratedFiltering />
                            <SortingState
                            // defaultSorting={this.state.defaulSortingData}
                            // onSortingChange={(val => { this.changeDefaultSorting(val) })}
                            // sorting={this.state.defaulSortingData}
                            />
                            <PagingState
                            // defaultCurrentPage={0}
                            // pageSize={10}
                            />
                            <TableSelection showSelectionColumn={false} />
                            <TableHeaderRow showSortingControls />
                            <TableColumnVisibility
                            // defaultHiddenColumnNames={defaultHiddenColumnNames}
                            // columnExtensions={tableColumnVisibilityColumnExtensions}
                            />
                            <Toolbar rootComponent={toolbarTemplate} />
                        </Grid>
                    </div>
                </Card>
            </React.Fragment>
        );
    }
}

export default PipelineStages;
