import React, { Component } from "react";
import { Dialog, DialogActions, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Checkbox, Tooltip, IconButton, Icon, Grid, Select, MenuItem, Button } from "@material-ui/core";
import { ValidatorForm, TextValidator } from "react-material-ui-form-validator";
class CreateNewLead extends Component {
    state = {
        userlist: 10,
        searchUsers: '',
    };
    handleChange = event => {
        event.persist();
        this.setState({ [event.target.name]: event.target.value });
    };
    handleFormSubmit = () => {
        console.log('submited')
    };
    render() {
        let { open, handleClose, handleMinimize, handleFull, fullScreen, minimizeScreen } = this.props;
        let { userlist, searchUsers } = this.state;
        return (
            <Dialog onClose={handleClose} open={open} maxWidth="md" fullWidth={true} className={`crm-custom-bg-primary custom_dialog ${minimizeScreen && fullScreen ? 'alignitemsend-fullscreen' : ''} ${minimizeScreen ? 'alignitemsend' : ''} ${fullScreen ? 'fullscreen' : ''}`} disableBackdropClick disableEscapeKeyDown>
                <div className="d-flex justify-content-between align-items-center pl-16 pr-4 py-4 bg-primary">
                    <h4 className="m-0 text-white">Select The Users You'd Like to Create Yearly Sales Revenue Goals For</h4>
                    <div className="d-flex">
                        <Tooltip title={minimizeScreen ? 'Normal Screen' : 'Minimize Screen'}>
                            <IconButton onClick={handleMinimize}>
                                <Icon className="text-white">{minimizeScreen ? 'add' : 'remove'}</Icon>
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={fullScreen ? 'Exit Full Screen' : 'Full Screen'}>
                            <IconButton onClick={handleFull}>
                                <Icon className="text-white">{fullScreen ? 'fullscreen_exit' : 'fullscreen'}</Icon>
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Close">
                            <IconButton onClick={handleClose}>
                                <Icon className="text-white">clear</Icon>
                            </IconButton>
                        </Tooltip>
                    </div>
                </div>
                <ValidatorForm ref="form" onSubmit={this.handleFormSubmit}>
                    <div className="dialog-body">
                        <Grid container spacing={2}>
                            <Grid item sm={6} xs={12}>
                                <Select displayEmpty
                                    name="userlist"
                                    value={userlist}
                                    onChange={this.handleChange}
                                    fullWidth
                                    MenuProps={{ className: 'choose_field_menu' }}
                                >
                                    <MenuItem value={10} className="select-menu-item">All user</MenuItem>
                                    <MenuItem value={20} className="select-menu-item">abc</MenuItem>
                                    <MenuItem value={30} className="select-menu-item">def</MenuItem>
                                </Select>
                            </Grid>
                            <Grid item sm={6} xs={12}>
                                <TextValidator
                                    className="w-100 input_bx"
                                    onChange={this.handleChange}
                                    autoFocus
                                    type="text"
                                    name="searchUsers"
                                    placeholder="Search Users"
                                    value={searchUsers}
                                />
                            </Grid>
                        </Grid>
                        <TableContainer className="simple_table">
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell width="50"></TableCell>
                                        <TableCell>Name</TableCell>
                                        <TableCell>Team</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    <TableRow>
                                        <TableCell><Checkbox value="checkbox" color="secondary" inputProps={{ 'aria-label': 'checkbox' }} /></TableCell>
                                        <TableCell>John smith</TableCell>
                                        <TableCell>Spartan , xyz</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell><Checkbox value="checkbox" color="secondary" inputProps={{ 'aria-label': 'checkbox' }} /></TableCell>
                                        <TableCell>John william</TableCell>
                                        <TableCell>Atens, abcd</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell><Checkbox value="checkbox" color="secondary" inputProps={{ 'aria-label': 'checkbox' }} /></TableCell>
                                        <TableCell>John smith</TableCell>
                                        <TableCell>Spartan , xyz</TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </div>
                    <DialogActions className="dialog-action">
                        <Button variant="contained" onClick={handleClose}>Cancel</Button>
                        <Button variant="contained" type="submit" color="primary">Save</Button>
                    </DialogActions>
                </ValidatorForm>
            </Dialog>
        );
    }
}

export default CreateNewLead;
