import React, { Component } from "react";
import { Button, IconButton, Icon, withStyles,  Card, TextField } from "@material-ui/core";
import { default as MaterialGrid } from '@material-ui/core/Grid';
import DropdownDefault from "../../Layout/DropdownDefault";
import { Link } from "react-router-dom";
import CreateNewLeadDialog from "../../Leads/CreateNewLeadDialog"
import {
    Grid,
    DragDropProvider,
    Table,
    TableHeaderRow,
    Toolbar,
    ColumnChooser,
    VirtualTable,
    TableSelection,
    TableColumnVisibility,
    SearchPanel,
    TableFixedColumns,
    TableColumnReordering,
    PagingPanel,
} from '@devexpress/dx-react-grid-material-ui';
import {
    SortingState,
    SearchState,
    IntegratedSorting,
    IntegratedFiltering,
    SelectionState,
    IntegratedSelection,
    PagingState,
    IntegratedPaging,
} from '@devexpress/dx-react-grid';
const IconSmall = withStyles(() => ({
    root: {
        fontSize: "1.5rem",
    }
}))(Icon);

class LeadsList extends Component {
    state = {
        isOpenedLeadList: false,
        isOpenedCustomFilters: false,
        isOpenedRange: false,
        shouldOpenCreateLeadDialog: false,
        FullCreateLeadDialog: false,
        minimizeLeadDialog: false,
        defaulSortingData: [
        ],
        selection: []
    };
    toggleLeadList = () => {
        this.setState(oldStateLeadList => ({ isOpenedLeadList: !oldStateLeadList.isOpenedLeadList }));
    }
    toggleCustomFilters = () => {
        this.setState(oldStateCustomFilters => ({ isOpenedCustomFilters: !oldStateCustomFilters.isOpenedCustomFilters }));
    }
    toggleRange = (e) => {
        e.preventDefault();
        this.setState(oldStateRange => ({ isOpenedRange: !oldStateRange.isOpenedRange }));
    }
    changeDefaultSorting = (val) => {
        let data = this.state.defaulSortingData;
        data = data.filter(sort => sort.columnName !== val[0].columnName).map(sort => {
            sort.direction = "desc"
            return sort;
        })
        data.push(val[0]);
        this.setState({
            defaulSortingData: data
        }, () => this.forceUpdate)
    }
    handleLeadDialogClose = () => {
        this.setState({ shouldOpenCreateLeadDialog: false });
    };
    handleLeadDialogMinimize = () => {
        this.setState(oldStateminimizeLeadDialog => ({ minimizeLeadDialog: !oldStateminimizeLeadDialog.minimizeLeadDialog }));
    };
    handleLeadDialogFull = () => {
        this.setState(oldStateFullCreateLeadDialog => ({ FullCreateLeadDialog: !oldStateFullCreateLeadDialog.FullCreateLeadDialog }));
    };
    setSelection = (val) => {
        this.setState({
            selection: val
        })
    }

    render() {
        let { isOpenedLeadList, isOpenedCustomFilters, isOpenedRange, shouldOpenCreateLeadDialog, minimizeLeadDialog, FullCreateLeadDialog } = this.state;
        const tableColumnExtensions = [
            { columnName: 'rating', width: 40 },
            { columnName: 'userinfo', width: 250 },

        ];

        const columns = [
            {
                name: "team",
                title: "Team name"
            },
            {
                name: "users",
                title: "Users"
            },
            {
                name: "action",
                title: "Action"
            },
        ];

        const rows = [
            {
                team: "Sparten",
                users: "10",
                action: "5",
            },
            {
                team: "Athens",
                users: "5",
                action: "5",
            },
        ];

        const defaultHiddenColumnNames = [];
        const tableColumnVisibilityColumnExtensions = [];
        const leftColumns = [];

        const toolbarTemplate = params => {
            return (
                <div className="d-flex">
                    <MaterialGrid container justify="space-between">
                        <MaterialGrid container justify="space-between">
                            <MaterialGrid>
                                <h3 className="ml-16">Team List</h3>
                            </MaterialGrid>
                            {this.state.selection.length ?
                                <MaterialGrid className="flex flex-middle ml-10">
                                    {/* <IconButton aria-label="Delete" size="small" className="ml-8">
                                        <IconSmall>delete</IconSmall>
                                    </IconButton> */}
                                    <Button variant="contained" color="primary" size="small">
                                        Delete
                                    </Button>
                                </MaterialGrid>
                                :
                                ''
                            }
                        </MaterialGrid>
                    </MaterialGrid>
                    {params.children}
                    <div className="d-inline-block ml-8">
                        {/* <DropdownDefault
                            menuButton={
                                <Button variant="contained" color="primary" size="small">
                                    Actions
                                </Button>
                            }
                        >
                            <MenuItem className="flex flex-middle">
                                <Icon className="mr-16">view_column</Icon> Customize columns
                            </MenuItem>
                            <MenuItem className="flex flex-middle">
                                <Icon className="mr-16">format_list_numbered</Icon> Create custom fileds
                        </MenuItem>
                        </DropdownDefault> */}
                    </div>
                    {/* <div className="d-inline-block ml-8">
                        <Button variant="contained" size="small">
                            Import
                        </Button>
                    </div> */}
                    <div className="d-inline-block ml-8 mr-16">
                        <Button variant="contained" color="secondary" onClick={() => this.setState({ shouldOpenCreateLeadDialog: true })} size="small" style={{ minWidth: 95 }}>
                            Create New
                            </Button>
                        {/* {shouldOpenCreateLeadDialog && (
                            <CreateNewLeadDialog
                                handleClose={this.handleLeadDialogClose}
                                open={shouldOpenCreateLeadDialog}
                                handleMinimize={this.handleLeadDialogMinimize}
                                handleFull={this.handleLeadDialogFull}
                                minimizeScreen={minimizeLeadDialog}
                                fullScreen={FullCreateLeadDialog}
                            />
                        )} */}
                    </div>
                </div>
            );
        };
        console.log(this.state.selection)
        return (
            <React.Fragment>
                <aside className="aside_left">
                    <Card elevation={3} className="pt-16">
                        <h5 onClick={this.toggleLeadList} className="cursor_poiter d-flex justify-content-between pl-16 pr-16">All Leads (1) <Icon className="vert-middle flex-end">{isOpenedLeadList ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}</Icon></h5>
                        {isOpenedLeadList &&
                            <div className="filter_menu">
                                <h6 className="mt-8 font-size-14 mb-0 pl-16 pr-16">Private Filters</h6>
                                <ul>
                                    <li><Link to="#">Date range filter</Link></li>
                                    <li><Link to="#">Tag filters</Link></li>
                                    <li><Link to="#">Testing filters</Link></li>
                                </ul>
                                <h6 className="mt-8 font-size-14 mb-0 mt-16 pl-16 pr-16">Public Filters</h6>
                                <ul>
                                    <li><Link to="#">Date range filter</Link></li>
                                    <li><Link to="#">Tag filters</Link></li>
                                    <li><Link to="#">Testing filters</Link></li>
                                </ul>
                            </div>
                        }
                    </Card>
                    <Card elevation={3} className={`pt-16 pb-16 ${isOpenedLeadList ? 'fixed_height' : 'fixed_height LeadList_collapse'}`}>
                        <div className="ml-16 mr-16">
                            <Button fullWidth className="btn_Primary" size="small" onClick={this.toggleCustomFilters}><Icon>add</Icon> Add custom filters</Button>
                        </div>
                        {isOpenedCustomFilters &&
                            <React.Fragment>
                                <div className="v_scroll position-relative ml-16 mt-16 pr-16">
                                    <MaterialGrid container justify="space-between">
                                        <MaterialGrid>
                                            <span className="font-size-14 font-weight-500">Interactions</span>
                                        </MaterialGrid>
                                        <MaterialGrid className="flex flex-middle">
                                            <Link to="/" className="text_link" onClick={this.toggleRange}>Select Range</Link>
                                        </MaterialGrid>
                                    </MaterialGrid>
                                    {isOpenedRange &&
                                        <MaterialGrid container spacing={2} className="flex-nowrap label-size-14" alignItems="flex-end">
                                            <MaterialGrid item>
                                                <TextField
                                                    id="From"
                                                    label="From"
                                                    type="text"
                                                    fullWidth
                                                />
                                            </MaterialGrid>
                                            <MaterialGrid item>
                                                <TextField
                                                    id="to"
                                                    label="To"
                                                    type="text"
                                                    fullWidth
                                                />
                                            </MaterialGrid>
                                            <MaterialGrid item>
                                                <IconButton
                                                    className="text-green"
                                                    aria-label="Apply"
                                                    color="primary"
                                                    size="small"
                                                >
                                                    <Icon>check_circle</Icon>
                                                </IconButton>
                                            </MaterialGrid>
                                        </MaterialGrid>
                                    }
                                    <MaterialGrid container justify="space-between" className="mt-16">
                                        <MaterialGrid>
                                            <span className="font-size-14 font-weight-500">Activity Type</span>
                                        </MaterialGrid>
                                        <MaterialGrid className="flex flex-middle">
                                        </MaterialGrid>
                                    </MaterialGrid>
                                    <MaterialGrid container justify="space-between" className="mt-16">
                                        <MaterialGrid>
                                            <span className="font-size-14 font-weight-500">Last Contacted</span>
                                        </MaterialGrid>
                                        <MaterialGrid className="flex flex-middle">
                                            <Link to="/" className="text_link">Select Date Range</Link>
                                        </MaterialGrid>
                                    </MaterialGrid>
                                    <MaterialGrid container justify="space-between" className="mt-16">
                                        <MaterialGrid>
                                            <span className="font-size-14 font-weight-500">Inactive Days</span>
                                        </MaterialGrid>
                                        <MaterialGrid className="flex flex-middle">
                                            <Link to="/" className="text_link">Select Range</Link>
                                        </MaterialGrid>
                                    </MaterialGrid>
                                </div>
                                <div className="fixed-bottom">
                                    <Button className="btn_Primary mb-16 px-12" size="small">Save Filter</Button>
                                </div>
                            </React.Fragment>
                        }
                    </Card>
                </aside>
                <div className="leads_list_table">
                    <Grid rows={rows} columns={columns}>
                        <SelectionState
                            selection={this.state.selection}
                            onSelectionChange={this.setSelection}
                        />
                        <IntegratedSelection />
                        <VirtualTable />
                        <SearchState defaultValue="" />
                        <IntegratedFiltering />
                        <SortingState
                            defaultSorting={this.state.defaulSortingData}
                            onSortingChange={(val => { this.changeDefaultSorting(val) })}
                            sorting={this.state.defaulSortingData}
                        />
                        <IntegratedSorting />
                        <DragDropProvider />
                        <PagingState
                            defaultCurrentPage={0}
                            pageSize={10}
                        />
                        <IntegratedPaging />
                        <Table columnExtensions={tableColumnExtensions} />
                        <TableSelection showSelectAll highlightRow />
                        <TableColumnReordering
                            defaultOrder={['position', 'company', 'email', 'contactowner', 'phone', 'status', 'statusduration', 'statusupdated', 'lastcontacted', 'interactions']}
                            onOrderChange={(val) => { console.log(val) }}
                        />
                        <TableHeaderRow showSortingControls />

                        <PagingPanel
                            pageSizes={[5, 10, 15, 0]}
                        />
                        <TableFixedColumns
                            leftColumns={leftColumns}
                        />
                        <TableColumnVisibility
                            defaultHiddenColumnNames={defaultHiddenColumnNames}
                            columnExtensions={tableColumnVisibilityColumnExtensions}
                        />
                        <Toolbar rootComponent={toolbarTemplate} />
                        <SearchPanel />
                        <ColumnChooser />
                    </Grid>
                </div>
            </React.Fragment>
        );
    }
}

export default LeadsList;
