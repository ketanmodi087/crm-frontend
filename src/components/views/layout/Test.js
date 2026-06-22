import React, { Component } from "react";
import { Button, IconButton, Icon, withStyles, MenuItem, Card, TextField } from "@material-ui/core";
import { default as MaterialGrid } from '@material-ui/core/Grid';
//import DropdownDefault from "../Layout/DropdownDefault";
import { Link } from "react-router-dom";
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
        isOpenedLeadList: true,
        isOpenedCustomFilters: false,
        isOpenedRange: false,
        defaulSortingData: [
            { columnName: 'userinfo', direction: 'asc' },
            { columnName: 'position', direction: 'desc' },
            { columnName: 'company', direction: 'desc' },
            { columnName: 'email', direction: 'desc' },
            { columnName: 'contactowner', direction: 'desc' },
            { columnName: 'phone', direction: 'desc' },
            { columnName: 'status', direction: 'desc' },
            { columnName: 'statusduration', direction: 'desc' },
            { columnName: 'statusupdated', direction: 'desc' },
            { columnName: 'lastcontacted', direction: 'desc' },
            { columnName: 'interactions', direction: 'desc' },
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

    setSelection = (val) => {
        this.setState({
            selection: val
        })
    }

    render() {
        let { isOpenedLeadList, isOpenedCustomFilters, isOpenedRange } = this.state;
        const tableColumnExtensions = [
            { columnName: 'rating', width: 40 },
            { columnName: 'userinfo', width: 250 },

        ];

        const columns = [
            {
                name: "rating",
                title: " "
            },
            {
                name: "userinfo",
                title: "Name"
            },
            {
                name: "position",
                title: "Position"
            },
            {
                name: "company",
                title: "Company"
            },
            {
                name: "email",
                title: "Email"
            },
            {
                name: "contactowner",
                title: "Contact owner"
            },
            {
                name: "phone",
                title: "Phone"
            },
            {
                name: "status",
                title: "Status"
            },
            {
                name: "statusduration",
                title: "Status Duration"
            },
            {
                name: "statusupdated",
                title: "Status Updated"
            },
            {
                name: "lastcontacted",
                title: "Last Contacted"
            },
            {
                name: "interactions",
                title: "Interactions"
            }
        ];

        const rows = [
            {
                rating: <IconButton className="text-secondary" size="small"><IconSmall>star</IconSmall></IconButton>,
                userinfo: <div className="white_space_nowrap"><img src="/assets/images/face-7.jpg" alt="user" width="36" className="circular-image-small" /><span className="font-weight-500 text_ellipsis"><Link to="/lead/lead/">John Williamson</Link></span></div>,
                position: "CTO",
                company: "Start up",
                email: <a href="mailto:John@gmail.com" className="text_link">John@gmail.com</a>,
                contactowner: "Justin",
                phone: "(415) 854-6956",
                status: "New",
                statusduration: "14",
                statusupdated: "12/26/2019",
                lastcontacted: "12/26/2019",
                interactions: "5",
            }, {
                rating: <IconButton className="text-secondary" size="small"><IconSmall>star</IconSmall></IconButton>,
                userinfo: <div className="white_space_nowrap"><img src="/assets/images/face-7.jpg" alt="user" width="36" className="circular-image-small" /><span className="font-weight-500 text_ellipsis"><Link to="/lead/lead/">John Williamson</Link></span></div>,
                position: "CTO",
                company: "Start up",
                email: <a href="mailto:John@gmail.com" className="text_link">John@gmail.com</a>,
                contactowner: "Justin",
                phone: "(415) 854-6956",
                status: "New",
                statusduration: "14",
                statusupdated: "12/26/2019",
                lastcontacted: "12/26/2019",
                interactions: "5",
            }, {
                rating: <IconButton className="text-secondary" size="small"><IconSmall>star</IconSmall></IconButton>,
                userinfo: <div className="white_space_nowrap"><img src="/assets/images/face-7.jpg" alt="user" width="36" className="circular-image-small" /><span className="font-weight-500 text_ellipsis"><Link to="/lead/lead/">John Williamson</Link></span></div>,
                position: "CTO",
                company: "Start up",
                email: <a href="mailto:John@gmail.com" className="text_link">John@gmail.com</a>,
                contactowner: "Justin",
                phone: "(415) 854-6956",
                status: "New",
                statusduration: "14",
                statusupdated: "12/26/2019",
                lastcontacted: "12/26/2019",
                interactions: "5",
            }, {
                rating: <IconButton className="text-secondary" size="small"><IconSmall>star</IconSmall></IconButton>,
                userinfo: <div className="white_space_nowrap"><img src="/assets/images/face-7.jpg" alt="user" width="36" className="circular-image-small" /><span className="font-weight-500 text_ellipsis"><Link to="/lead/lead/">John Williamson</Link></span></div>,
                position: "CTO",
                company: "Start up",
                email: <a href="mailto:John@gmail.com" className="text_link">John@gmail.com</a>,
                contactowner: "Justin",
                phone: "(415) 854-6956",
                status: "New",
                statusduration: "14",
                statusupdated: "12/26/2019",
                lastcontacted: "12/26/2019",
                interactions: "5",
            },
            {
                rating: <IconButton className="text-secondary" size="small"><IconSmall>star</IconSmall></IconButton>,
                userinfo: <div className="white_space_nowrap"><img src="/assets/images/face-7.jpg" alt="user" width="36" className="circular-image-small" /><span className="font-weight-500 text_ellipsis"><Link to="/lead/lead/">John Williamson</Link></span></div>,
                position: "CTO",
                company: "Start up",
                email: <a href="mailto:John@gmail.com" className="text_link">John@gmail.com</a>,
                contactowner: "Justin",
                phone: "(415) 854-6956",
                status: "New",
                statusduration: "14",
                statusupdated: "12/26/2019",
                lastcontacted: "12/26/2019",
                interactions: "5",
            }
        ];

        const defaultHiddenColumnNames = ['lastName'];
        const tableColumnVisibilityColumnExtensions = [
            { columnName: 'userinfo', togglingEnabled: false },
        ];
        const leftColumns = [TableSelection.COLUMN_TYPE, 'userinfo', "rating"];

        const toolbarTemplate = params => {
            return (
                <div className="d-flex">
                    <MaterialGrid container justify="space-between">
                        <MaterialGrid>
                            <MaterialGrid container justify="space-between">
                                <MaterialGrid>
                                    <h3 className="ml-16">Leads</h3>
                                </MaterialGrid>
                                {this.state.selection.length ?
                                    <MaterialGrid className="flex flex-middle ml-10">
                                        {this.state.selection.length}  selected
                                         <IconButton aria-label="Email" size="small" className="ml-8">
                                            <IconSmall>email</IconSmall>
                                        </IconButton>
                                        <IconButton aria-label="Edit" size="small" className="ml-8">
                                            <IconSmall>edit</IconSmall>
                                        </IconButton>
                                        <IconButton aria-label="Delete" size="small" className="ml-8">
                                            <IconSmall>delete</IconSmall>
                                        </IconButton>
                                        {/* <DropdownDefault
                                            menuButton={
                                                <IconButton size="small" className="ml-8">
                                                    <Icon>more_vert</Icon>
                                                </IconButton>
                                            }
                                        >
                                            <MenuItem className="flex flex-middle">
                                                <Icon className="mr-16">call_merge</Icon> Merge leads
                                            </MenuItem>
                                            <MenuItem className="flex flex-middle">
                                                <Icon className="mr-16">file_download</Icon> Export List
                                            </MenuItem>
                                        </DropdownDefault> */}
                                    </MaterialGrid>
                                    :
                                    ''
                                }
                            </MaterialGrid>
                        </MaterialGrid>
                        <MaterialGrid>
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
                    <div className="d-inline-block ml-8">
                        <Button variant="contained" size="small">
                            Import
                            </Button>
                    </div>
                    <div className="d-inline-block ml-8 mr-16">
                        <Button variant="contained" color="secondary" size="small" style={{ minWidth: 95 }}>
                            Create New
                            </Button>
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
                                        <MaterialGrid container spacing={2} className="flex-nowrap label-size-14">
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
                                            <MaterialGrid item className="flex align-items-end">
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
                <Card elevation={3} className="fixed_layout">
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
                </Card>
            </React.Fragment>
        );
    }
}

export default LeadsList;
