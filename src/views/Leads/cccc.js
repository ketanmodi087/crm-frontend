import React, { Component } from "react";
import { Dialog, IconButton, RadioGroup, Button, Icon, Tooltip, Grid, FormControl, Select, InputLabel, Menu, MenuItem, List, ListItem, ListItemText, DialogActions, Chip, TextField, Radio } from "@material-ui/core";
import { ValidatorForm, TextValidator, SelectValidator, Radio } from "react-material-ui-form-validator";
import Autocomplete from '@material-ui/lab/Autocomplete';
import { Link } from "react-router-dom";
import { connect } from "react-redux";
import * as actionCreators from '../../store/actions/index';
import Server from "../../Common/Server"

import InputAdornment from '@material-ui/core/InputAdornment';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';
import {
  MuiPickersUtilsProvider,
  KeyboardTimePicker,
  KeyboardDatePicker,
} from '@material-ui/pickers';
import "date-fns";
import DateFnsUtils from "@date-io/date-fns";
import moment from 'moment';


export const CreateFieldsDynamicLeadEdit = (data) => {
  var elements = data.state.fieldsList
  var fieldsArray = [];
  elements.map((v, i) => {
    if (v.fieldstatus === true) {
      if (v.fieldtype.id == '1' && ((v.fieldkey == "websites" || v.fieldkey == "social" || v.fieldkey == "phones" || v.fieldkey == "email") && v.is_default)) {
        {
          let tempFieldArray = []
          data.state.fieldsObj[v.fieldkey].values && data.state.fieldsObj[v.fieldkey].values.map((row, index) => {
            if (!row.id) {
              data.handleAddMoreField("id", v.fieldkey, index, v.options[0].id)
            }
            if (v.fieldkey === "email") {//for email validation
              tempFieldArray.push(
                <>
                  <Select
                    key={index}
                    name={v.fieldkey}
                    className="input_bx"
                    id={v.id}
                    value={row.id}
                    disableUnderline
                    onChange={(event) => data.handleAddMoreField("id", v.fieldkey, index, event.target.value)}
                    SelectDisplayProps={{ className: "multiple-text-dropdown" }}
                  >
                    {v.options && v.options.map((item, key) =>
                      <MenuItem key={item.id} value={item.id}>{item.optionvalue}</MenuItem>
                    )}
                  </Select>
                  <span style={{ color: '#0000008a' }}>{(v.recordeditdefaultvalue == 2) ? "*" : ""}</span>
                  {
                    data.state.isEditEmail ?
                      <TextValidator
                        ref={ref => data[v.fieldkey] = ref}
                        onBlur={(event) => data.focusOutSubmitForm(event, v.id, v.fieldkey)}
                        type="text"
                        id={v.id}
                        placeholder={"Add " + v.fieldkey}
                        className="w-100 input_bx"
                        onChange={(event) => data.handleAddMoreField("value", v.fieldkey, index, event.target.value)}
                        name={v.fieldkey}
                        value={row.value}
                        disabled={v.recordeditdefaultvalue == 3 ? true : false}
                        validators={(v.recordeditdefaultvalue == 2) ? ["required", "isEmail"] : ["isEmail"]}
                        errorMessages={(v.recordeditdefaultvalue == 2) ? ["This field is required", "Please enter a valid email address."] : ["Please enter a valid email address."]}
                      />
                      :
                      <div className="w-100 input_bx"
                        onClick={() => data.onEmailClick()}>
                        {
                          data.state.allSettings.setting_one === 1 ?
                            <a className="text_link"
                              onClick={(e) => data.isOpenedClickEmailToggle(e)} >
                              {row.value}
                            </a>
                            :
                            data.state.allSettings.setting_one === 2 ?
                              data.state.allSettings.setting_three === true ?
                                <a target="_blank"
                                  href={"https://mail.google.com/mail/?view=cm&fs=1&to=" + row.value + "&bcc=" + data.state.mailboxid + Server.BCCINBOX}
                                  className="text_link">
                                  {row.value}
                                </a>
                                :
                                <a target="_blank"
                                  href={"https://mail.google.com/mail/?view=cm&fs=1&to=" + row.value}
                                  className="text_link">
                                  {row.value}
                                </a>
                              :
                              <a target="_blank"
                                href={"mailto:" + row.value}
                                className="text_link">
                                {row.value}
                              </a>
                        }
                      </div>
                  }
                </>
              )
            } else if (data.state.hasRingCentralConnect === true) {
              if (v.fieldkey === "phones") {
                tempFieldArray.push(
                  <>
                    <Select
                      name={v.fieldkey}
                      id={v.id}
                      value={row.id}
                      className="input_bx"
                      disableUnderline
                      onChange={(event) => data.handleAddMoreField("id", v.fieldkey, index, event.target.value)}
                      SelectDisplayProps={{ className: "multiple-text-dropdown" }}
                    >
                      {v.options && v.options.map((item, key) =>
                        <MenuItem key={item.id} value={item.id}>{item.optionvalue}</MenuItem>
                      )}
                    </Select>
                    {
                      data.state.isEditPhone ?
                        <TextValidator
                          type="text"
                          id={v.id}
                          placeholder={"Add " + v.fieldkey}
                          className="w-100 input_bx"
                          onChange={(event) => data.handleAddMoreField("value", v.fieldkey, index, event.target.value)}
                          ref={ref => data[v.fieldkey] = ref}
                          onBlur={(event) => data.focusOutSubmitForm(event, v.id, v.fieldkey)}
                          name={v.fieldkey}
                          value={row.value}
                          disabled={v.recordeditdefaultvalue == 3 ? true : false}
                        />
                        :
                        <div className="w-100 input_bx"
                          onClick={() => data.onPhoneClick()}>
                          {
                            data.state.hasRingCentralConnect === true ?
                              <a target="_blank"
                                href={"tel:" + row.value}
                                className="text_link">
                                {row.value}
                              </a>
                              :
                              <a target="_blank"
                                className="text_link">
                                {row.value}
                              </a>
                          }
                        </div>
                    }
                    {v.fieldkey != "email" && row.value && index == (data.state.fieldsObj[v.fieldkey].values.length - 1) &&
                      <span className="add-more-field" type="button" onClick={() => { data.addNewField(v.fieldkey, v.options[0]) }}>Add More</span>
                    }
                  </>
                )
              }
            } else {
              tempFieldArray.push(
                <>
                  <Select
                    name={v.fieldkey}
                    id={v.id}
                    value={row.id}
                    className="input_bx"
                    disableUnderline
                    onChange={(event) => data.handleAddMoreField("id", v.fieldkey, index, event.target.value)}
                    SelectDisplayProps={{ className: "multiple-text-dropdown" }}
                  >
                    {v.options && v.options.map((item, key) =>
                      <MenuItem key={item.id} value={item.id}>{item.optionvalue}</MenuItem>
                    )}
                  </Select>
                  <TextValidator
                    type="text"
                    id={v.id}
                    placeholder={"Add " + v.fieldkey}
                    className="w-100 input_bx"
                    onChange={(event) => data.handleAddMoreField("value", v.fieldkey, index, event.target.value)}
                    ref={ref => data[v.fieldkey] = ref}
                    onBlur={(event) => data.focusOutSubmitForm(event, v.id, v.fieldkey)}
                    name={v.fieldkey}
                    value={row.value}
                    disabled={v.recordeditdefaultvalue == 3 ? true : false}
                  />
                  {v.fieldkey != "email" && row.value && index == (data.state.fieldsObj[v.fieldkey].values.length - 1) &&
                    <span className="add-more-field" type="button" onClick={() => { data.addNewField(v.fieldkey, v.options[0]) }}>Add More</span>
                  }
                </>
              )
            }
          })
          fieldsArray.push(
            <Grid item xs={12}>
              {tempFieldArray}
            </Grid>
          )
        }

      } else if (v.fieldtype.id == '1' && v.id == '1') {
        fieldsArray.push(<>
          <Grid item xs={12}>
            <InputLabel>First Name</InputLabel>
            <TextValidator
              type="text"
              id={v.id}
              disabled={v.recordeditdefaultvalue == 3 ? true : false}
              className="w-100 input_bx"
              required={(v.recordcreationdefaultvalue == 2) ? true : false}
              placeholder={"Add First Name"}
              onChange={(event) => data.handleChange({ fieldid: v.id, leadvalue: event.target.value }, v.fieldkey)}
              ref={ref => data[v.fieldkey] = ref}
              onBlur={(event) => data.focusOutSubmitForm(event, v.id, v.fieldkey)}
              name={v.fieldkey}
              value={data.state.fieldsObj[v.fieldkey] ? data.state.fieldsObj[v.fieldkey].leadvalue : ""}
              validators={(v.recordeditdefaultvalue == 2) ? ["required"] : []}
              errorMessages={(v.recordeditdefaultvalue == 2) ? ["This field is required"] : []}
            />
          </Grid>
          <Grid item xs={12}>
            <InputLabel> Last Name</InputLabel>
            <TextValidator
              type="text"
              id="lastname"
              disabled={v.recordeditdefaultvalue == 3 ? true : false}
              className="w-100 input_bx"
              // label={"Last Name"}
              placeholder={"Add Last Name"}
              onChange={(event) => data.handleNormalFields(event)}
              ref={ref => data[v.fieldkey] = ref}
              onBlur={(event) => data.focusOutSubmitForm(event, v.id, v.fieldkey)}
              name={"lastname"}
              value={data.state.lastname}


            />
          </Grid></>
        )
      } else if (v.fieldtype.id == '1' && v.fieldkey == 'tags') {
        var valTag = [];
        if (data.state.fieldsObj[v.fieldkey]) {
          valTag = data.state.fieldsObj[v.fieldkey].values
        }
        fieldsArray.push(<Grid item xs={12}>
          <InputLabel>Tags</InputLabel>
          <Autocomplete
            disableOpenOnFocus
            multiple
            value={valTag}
            filterSelectedOptions
            disabled={v.recordeditdefaultvalue == 3 ? true : false}
            name={v.fieldkey}
            id="tagInputId"
            options={data.state.systemTagsList.map(option => option.tagname)}
            freeSolo
            onChange={(event, value) => data.handleChange({ fieldid: v.id, values: value }, v.fieldkey, 'allowSubmitChange')}
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip
                  key={index}
                  label={option.charAt(0).toUpperCase() + option.slice(1)} {...getTagProps({ index })} />
              ))
            }
            renderInput={params => (
              <TextValidator
                {...params}
                // label="Tags"
                placeholder="Add Tag"
                className="w-100 input_bx"
                ref={ref => data[v.fieldkey] = ref}
                onBlur={(event) => data.focusOutSubmitForm(event, v.id, v.fieldkey)}
                onFocus={() =>
                  setTimeout(() => {
                    document.getElementById("tagInputId").value = "";
                  }, 0)
                }
              />
            )}
          />
        </Grid>)
      } else if (v.fieldtype.id == '1' && v.id == '4') {//owner field
        var nameOwner = [];
        if (data.state.fieldsObj[v.fieldkey]) {
          nameOwner = data.state.fieldsObj[v.fieldkey].values
        }
        fieldsArray.push(<Grid item xs={12}>
          {/* <FormControl className="w-100 input_bx"> */}
          <InputLabel>Owner</InputLabel>
          <Autocomplete
            disableOpenOnFocus
            forcePopupIcon={false}
            name={v.fieldkey}
            options={data.state.usersListArray}
            getOptionLabel={option => option.name}
            value={nameOwner}
            disabled={v.recordeditdefaultvalue == 3 ? true : false}
            name={v.fieldkey}
            onChange={(event, value) => data.handleChange({ fieldid: v.id, values: value }, v.fieldkey, 'allowSubmitChange')}
            id={v.id}
            renderInput={params => (
              <TextValidator
                ref={ref => data[v.fieldkey] = ref}
                onBlur={(event) => data.focusOutSubmitForm(event, v.id, v.fieldkey)}
                {...params}
                placeholder="Add Owner"
                variant="standard"
                // label={"Owner"}
                fullWidth
                className="w-100 input_bx"
              />
            )}
          />
          {/* </FormControl> */}
        </Grid>)
      } else if (v.fieldtype.id == '1' && v.id == '14') {// value field
        fieldsArray.push(
          <>
            {data.state.focusValue &&
              <Grid item xs={4}>
                {/* <FormControl className="w-100 input_bx"> */}
                <InputLabel>{v.fieldlabel}</InputLabel>
                <SelectValidator
                  // label={v.fieldlabel}
                  value={data.state.companyCurrencyData.currencyid}
                  name={"currency"}
                  id={"currency"}
                  SelectProps={{ onClose: data.currencyDropdownClose }}
                  placeholder={"Add " + v.fieldlabel}
                  className="w-100 input_bx"
                >
                  <MenuItem className="select-menu-item item-with-link" value={data.state.companyCurrencyData.currencyid}>{data.state.companyCurrencyData.detail.code}</MenuItem>
                </SelectValidator>
                {/* </FormControl> */}
              </Grid>
            }
            <Grid item xs={data.state.focusValue ? 8 : 12} row className={data.state.focusValue ? "" : ""}>
              <InputLabel>{v.fieldlabel}</InputLabel>
              <TextValidator
                type="number"
                pattern="[0-9]*"
                id={v.id}
                disabled={v.recordeditdefaultvalue == 3 ? true : false}
                className="w-100 input_bx"
                onFocus={data.focusInValue}
                // label={!data.state.focusValue ? v.fieldlabel : ""}
                onChange={(event) => data.handleChange({ fieldid: v.id, leadvalue: event.target.value }, v.fieldkey)}
                onKeyPress={event => (event.key === '-') && event.preventDefault()}
                ref={ref => data[v.fieldkey] = ref}
                onBlur={(event) => data.focusOutSubmitForm(event, v.id, v.fieldkey)}
                name={v.fieldkey}
                placeholder={"Add Value"}
                value={data.state.fieldsObj[v.fieldkey] ? data.state.fieldsObj[v.fieldkey].leadvalue : ""}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      {data.state.companyCurrencyData.symbol}
                    </InputAdornment>
                  )
                }}
              />
            </Grid>
          </>
        )
      } else if (v.fieldtype.id == '1' || v.fieldtype.id == '9') {
        fieldsArray.push(<Grid item xs={12}>
          <InputLabel>{v.fieldlabel}</InputLabel>
          <TextValidator
            type="text"
            id={v.id}
            disabled={v.recordeditdefaultvalue == 3 ? true : false}
            className="w-100 input_bx"
            // label={v.fieldlabel}
            onChange={(event) => data.handleChange({ fieldid: v.id, leadvalue: event.target.value }, v.fieldkey)}
            ref={ref => data[v.fieldkey] = ref}
            onBlur={(event) => data.focusOutSubmitForm(event, v.id, v.fieldkey)}
            name={v.fieldkey}
            value={data.state.fieldsObj[v.fieldkey] ? data.state.fieldsObj[v.fieldkey].leadvalue : ""}
            placeholder={"Add " + v.fieldlabel}

          />
        </Grid>)
      }
      else if (v.fieldtype.id == '6' || v.fieldtype.id == '10' || v.fieldtype.id == '7') {
        fieldsArray.push(<Grid item xs={12}>
          <InputLabel>{v.fieldlabel}</InputLabel>
          <TextValidator
            type="number"
            id={v.id}
            disabled={v.recordeditdefaultvalue == 3 ? true : false}
            className="w-100 input_bx"
            // label={v.fieldlabel}
            onChange={(event) => data.handleChange({ fieldid: v.id, leadvalue: event.target.value }, v.fieldkey)}
            ref={ref => data[v.fieldkey] = ref}
            onBlur={(event) => data.focusOutSubmitForm(event, v.id, v.fieldkey)}
            name={v.fieldkey}
            value={data.state.fieldsObj[v.fieldkey] ? data.state.fieldsObj[v.fieldkey].leadvalue : ""}
            placeholder={"Add " + v.fieldlabel}

          />
        </Grid>)
      }

      if (v.fieldtype.id == '2' && v.id == "8") {//Address Fields.
        var displayMapLink = false;
        var mapAddress = "";

        if (data.state.fieldsObj[v.fieldkey] && data.state.fieldsObj[v.fieldkey].leadvalue != "" || data.state.city || data.state.state || data.state.country || data.state.zipcode) {
          displayMapLink = true
          var line1 = ""

          if (data.state.fieldsObj[v.fieldkey] != undefined) {
            line1 = data.state.fieldsObj[v.fieldkey].leadvalue
          }
          var line2 = data.state.city
          var line3 = data.state.addressState
          var line4 = (data.state.country && data.state.country.name) ? data.state.country.name : "";
          var line5 = data.state.zipcode
          var mapAddress = encodeURI(line1 + " " + line2 + " " + line3 + " " + line5 + " " + line4);
        }
        fieldsArray.push(
          <>
            {displayMapLink &&
              <Grid item xs={12}>
                <a className="pull-right" style={{ color: '#7467ef' }} target="_blank" href={"https://maps.google.com/?q=" + mapAddress}>Address Map</a>
              </Grid>
            }
            <Grid item xs={12}>
              <InputLabel>Address</InputLabel>
              <TextValidator
                multiline
                type="text"
                id={v.id}
                placeholder={"Street"}
                disabled={v.recordeditdefaultvalue == 3 ? true : false}
                className="w-100 input_bx"
                // label={v.fieldlabel}
                onChange={(event) => data.handleChange({ fieldid: v.id, leadvalue: event.target.value }, v.fieldkey)}
                ref={ref => data[v.fieldkey] = ref}
                onBlur={(event) => data.focusOutSubmitForm(event, v.id, v.fieldkey)}
                name={v.fieldkey}
                value={data.state.fieldsObj[v.fieldkey] ? data.state.fieldsObj[v.fieldkey].leadvalue : ""}
              />
            </Grid>
            <Grid item xs={4}>
              <TextValidator
                type="text"
                id={"city"}
                disabled={v.recordeditdefaultvalue == 3 ? true : false}
                className="w-100 input_bx"
                // label={"City"}
                placeholder={"City"}
                onChange={(event) => data.handleNormalFields(event)}
                ref={ref => data['city'] = ref}
                onBlur={(event) => data.focusOutSubmitForm(event, v.id, 'city')}
                name={"city"}
                value={data.state.city}


              />
            </Grid>
            <Grid item xs={4}>
              <TextValidator
                type="text"
                id={"addressState"}
                disabled={v.recordeditdefaultvalue == 3 ? true : false}
                className="w-100 input_bx"
                // label={"State"}
                placeholder={"State"}
                onChange={(event) => data.handleNormalFields(event)}
                ref={ref => data['addressState'] = ref}
                onBlur={(event) => data.focusOutSubmitForm(event, v.id, 'addressState')}
                name={"addressState"}
                value={data.state.addressState}


              />
            </Grid>
            <Grid item xs={4}>
              <TextValidator
                type="text"
                id={"zipcode"}
                disabled={v.recordeditdefaultvalue == 3 ? true : false}
                className="w-100 input_bx"
                name={"zipcode"}
                placeholder={"Zipcode"}
                onChange={(event) => data.handleNormalFields(event)}
                ref={ref => data['zipcode'] = ref}
                onBlur={(event) => data.focusOutSubmitForm(event, v.id, 'zipcode')}
                name={"zipcode"}
                value={data.state.zipcode}


              />
            </Grid>
            <Grid item xs={12}>
              {/* <FormControl className="w-100 input_bx"> */}
              <Autocomplete
                disableOpenOnFocus
                forcePopupIcon={false}
                disabled={v.recordeditdefaultvalue == 3 ? true : false}
                name={"country"}
                onChange={data.handleCountryChange}
                id={"country"}
                value={data.state.country}
                options={data.state.countryListArray}
                getOptionLabel={option => option.name}
                renderInput={params => (
                  <TextValidator
                    ref={ref => data['country'] = ref}
                    onBlur={(event) => data.focusOutSubmitForm(event, v.id, 'country')}
                    {...params}
                    variant="standard"
                    placeholder={"Country"}
                    fullWidth
                    className="w-100 input_bx"
                  />
                )}
              />
              {/* </FormControl> */}
            </Grid>
          </>
        )
      } else if (v.fieldtype.id == '2') {
        fieldsArray.push(<Grid item xs={12}>
          <InputLabel>    {v.fieldlabel}</InputLabel>
          <TextValidator
            multiline
            type="text"
            id={v.id}
            disabled={v.recordeditdefaultvalue == 3 ? true : false}
            className="w-100 input_bx"
            // label={v.fieldlabel}
            placeholder={"Add " + v.fieldlabel}
            onChange={(event) => data.handleChange({ fieldid: v.id, leadvalue: event.target.value }, v.fieldkey)}
            ref={ref => data[v.fieldkey] = ref}
            onBlur={(event) => data.focusOutSubmitForm(event, v.id, v.fieldkey)}
            name={v.fieldkey}
            value={data.state.fieldsObj[v.fieldkey] ? data.state.fieldsObj[v.fieldkey].leadvalue : ""}
          />
        </Grid>)
      }

      if (v.fieldtype.id == '4') {
        if (v.id === "11" || v.id === "3" || v.id === "5") {
          var valDropdown = "";
          if (v.options && data.state.fieldsObj[v.fieldkey] && data.state.fieldsObj[v.fieldkey].values) {
            valDropdown = v.options.filter(row => row.id == data.state.fieldsObj[v.fieldkey].values.id)[0]
          }
          //set Visibility
          if (v.id === "5") {
            if (data.state.userRole !== 3 &&
              data.state.hasActiveTeamPermission === true) {
              fieldsArray.push(
                <Grid item xs={12}>
                  <InputLabel>    {v.fieldlabel}</InputLabel>
                  {!data.state.isEditVisibility ?
                    <Grid container justify="space-between" className="edit_visibilty">
                      <h5 className="font-size-13 font-weight-400 mt-4">
                        {
                          data.state.teamvisible === false ?
                            (
                              "Manually set visibility:" +
                              (data.state.fieldsObj[v.fieldkey]
                                && data.state.fieldsObj[v.fieldkey].values.name ?
                                data.state.fieldsObj[v.fieldkey].values.name
                                : "")
                            )
                            :
                            "0 users"
                        }
                      </h5>
                      <span
                        type="button"
                        onClick={data.handleToggleEditVisibility}
                        className="cursor-pointer font-size-13 mt-4 hover_show pr-16 text_link" >
                        Edit
                        </span>
                    </Grid>
                    :
                    <Grid container className="pl-4 pt-4">
                      <RadioGroup aria-label="gender" value={data.state.teamvisible} name="teamvisible"
                        onChange={(event) =>
                          data.handleChangeVisibilityRadio(event.target.value)
                        }>
                        <FormControlLabel value={true} className="pb-4 mb--8" control={<Radio color={"primary"} />}
                          label={
                            <div className="w-100">
                              <span className="d-block font-size-13 font-weight-500">Use team visibility settings</span>
                              <h5 className="font-size-13 font-weight-400 ">0 users</h5>
                            </div>
                          }
                        />
                        <FormControlLabel value={false} control={<Radio color={"primary"} />}
                          label={
                            <div className="w-100">
                              <span className="d-block font-size-13 font-weight-500">Manually set visibility</span>
                              {
                                data.state.teamvisible === true &&
                                <h5 className="font-size-13 font-weight-400 ">
                                  {data.state.fieldsObj[v.fieldkey]
                                    ? data.state.fieldsObj[v.fieldkey].values.name
                                    : ""}
                                </h5>
                              }
                            </div>
                          } />
                      </RadioGroup>
                      {data.state.teamvisible === false &&
                        <SelectValidator
                          ref={(ref) => (data[v.fieldkey] = ref)}
                          disabled={v.recordcreationdefaultvalue == 3 ? true : false}
                          value={valDropdown}
                          className="w-100 input_bx mt--16 pl-24"
                          onChange={(event) =>
                            data.handleChange(
                              { fieldid: v.id, values: event.target.value },
                              v.fieldkey
                            )
                          }
                          name={v.fieldlabel}
                          id={v.id}
                          required={v.recordcreationdefaultvalue == 2 ? true : false}
                          // label={v.fieldlabel}
                          placeholder={"Add " + v.fieldlabel}
                          validators={
                            v.recordcreationdefaultvalue == 2 ? ["required"] : []
                          }
                          errorMessages={
                            v.recordcreationdefaultvalue == 2
                              ? ["This field is required"]
                              : []
                          }
                        >
                          {v.options &&
                            v.options.map((item, key) => (
                              <MenuItem
                                className="select-menu-item w-100 input_bx"
                                key={item.id}
                                value={item}
                              >
                                {item.name}
                              </MenuItem>
                            ))}
                          {v.options && v.id == "3" && (
                            <MenuItem
                              className="select-menu-item item-with-link"
                              value={5}
                            >
                              <Link to="/settings/lead-statuses">
                                Customize Lead Statuses
                          </Link>
                            </MenuItem>
                          )}
                        </SelectValidator>
                      }
                      {
                        data.state.fieldsObj[v.fieldkey] &&
                        data.state.fieldsObj[v.fieldkey].values &&
                        data.state.fieldsObj[v.fieldkey].values.id === 2 &&
                        data.state.selctedTeamList.map((team, i) => (
                          <Autocomplete
                            key={i}
                            disableOpenOnFocus
                            forcePopupIcon={false}
                            name={"team" + i}
                            className="w-100 input_bx "
                            options={data.state.teamList}
                            getOptionLabel={(option) => option.teamname}
                            value={team}
                            onChange={(event, value) =>
                              data.teamHandleChange(i, value, "team")}
                            renderInput={(params) => (
                              <TextValidator
                                {...params}
                                required={i == 0 ? true : false}
                                variant="standard"
                                className="w-100 input_bx pl-24"
                                fullWidth
                                placeholder="Add Team "
                                name={"team" + i}
                                value={team.teamname && team.teamname.length > 0 ? team.teamname : null}
                              />
                            )}
                          />
                        ))
                      }
                      <Grid
                        container
                        direction="row"
                        justify="flex-end"
                        alignItems="center"
                        spacing={2}
                        className="mt-4"
                      >
                        <Button variant="contained" size="small" className="mr-10"
                          onClick={data.hadleCancelvisibility}>
                          Cancel</Button>
                        <Button variant="contained"
                          size="small" onClick={data.handleVisibilitySave}
                          color="primary">Save</Button>
                      </Grid>
                    </Grid>
                  }
                </Grid>
              )
            } else {//simple visible for all other  user  with team selection 
              fieldsArray.push(
                <Grid item xs={12}>
                  <InputLabel>{v.fieldlabel}</InputLabel>
                  <SelectValidator
                    ref={(ref) => (data[v.fieldkey] = ref)}
                    disabled={v.recordcreationdefaultvalue == 3 ? true : false}
                    value={
                      data.state.fieldsObj[v.fieldkey]
                        ? data.state.fieldsObj[v.fieldkey].values
                        : ""
                    }
                    className="w-100 input_bx"
                    onChange={(event) =>
                      data.handleChange(
                        { fieldid: v.id, values: event.target.value },
                        v.fieldkey
                      )
                    }
                    name={v.fieldlabel}
                    id={v.id}
                    required={v.recordcreationdefaultvalue == 2 ? true : false}
                    // label={v.fieldlabel}
                    placeholder={"Add " + v.fieldlabel}
                    validators={
                      v.recordcreationdefaultvalue == 2 ? ["required"] : []
                    }
                    errorMessages={
                      v.recordcreationdefaultvalue == 2
                        ? ["This field is required"]
                        : []
                    }
                  >
                    {v.options &&
                      v.options.map((item, key) => (
                        <MenuItem
                          className="select-menu-item w-100 input_bx"
                          key={item.id}
                          value={item}
                        >
                          {item.name}
                        </MenuItem>
                      ))}
                    {v.options && v.id == "3" && (
                      <MenuItem
                        className="select-menu-item item-with-link"
                        value={5}
                      >
                        <Link to="/settings/lead-statuses">
                          Customize Lead Statuses
                        </Link>
                      </MenuItem>
                    )}
                  </SelectValidator>
                  {
                    data.state.fieldsObj[v.fieldkey] &&
                    data.state.fieldsObj[v.fieldkey].values &&
                    data.state.fieldsObj[v.fieldkey].values.id === 2 &&
                    data.state.selctedTeamList.map((team, i) => (
                      <Autocomplete
                        key={i}
                        disableOpenOnFocus
                        forcePopupIcon={false}
                        name={"team" + i}
                        className="w-100 input_bx "
                        options={data.state.teamList}
                        getOptionLabel={(option) => option.teamname}
                        value={team}
                        onChange={(event, value) =>
                          data.teamHandleChange(i, value, "team")}
                        renderInput={(params) => (
                          <TextValidator
                            {...params}
                            variant="standard"
                            className="w-100 input_bx"
                            fullWidth
                            placeholder="Add Team "
                            name={"team" + i}
                            value={team.teamname && team.teamname.length > 0 ? team.teamname : null}
                          />
                        )}
                      />
                    ))
                  }
                </Grid>
              )
            }
          }
          //5-visibility with team end
          else {
            fieldsArray.push(<Grid item xs={12}>
              <InputLabel>    {v.fieldlabel}</InputLabel>
              <SelectValidator
                className="input_bx"
                disabled={v.recordeditdefaultvalue == 3 ? true : false}
                value={valDropdown}
                onChange={(event) => data.handleChange({ fieldid: v.id, values: event.target.value }, v.fieldkey, 'allowSubmitChange')}
                name={v.fieldkey}
                id={v.id}
                placeholder={"Add " + v.fieldlabel}
                // label={v.fieldlabel}
                ref={ref => data[v.fieldkey] = ref}
                className="w-100 input_bx"
              >
                {v.options && v.options.map((item, key) =>
                  <MenuItem className="select-menu-item w-100 input_bx" key={item.id} value={item}>{item.name}</MenuItem>
                )}
                {v.options && v.id == "3" &&
                  <MenuItem className="select-menu-item item-with-link" value={'link'}><Link to="/settings/lead-statuses">Customize Lead Statuses</Link></MenuItem>
                }
              </SelectValidator>
              {/* </FormControl> */}
            </Grid>)
          }
        } else {
          var valDropdown = {};
          if (v.options && data.state.fieldsObj[v.fieldkey] && data.state.fieldsObj[v.fieldkey].values) {
            //valDropdown = data.state.fieldsObj[v.fieldkey].values
            valDropdown = v.options.filter(row => row.id == data.state.fieldsObj[v.fieldkey].values.id)[0]
          }
          fieldsArray.push(<Grid item xs={12}>
            {/* <FormControl className="w-100 input_bx"> */}
            <InputLabel>{v.fieldlabel}</InputLabel>
            <SelectValidator
              className="w-100 input_bx"
              // label={v.fieldlabel}
              disabled={v.recordeditdefaultvalue == 3 ? true : false}
              value={valDropdown}
              placeholder={"Add " + v.fieldlabel}
              onChange={(event) => data.handleChange({ fieldid: v.id, values: event.target.value }, v.fieldkey, 'allowSubmitChange')}
              name={v.fieldlabel}
              id={v.id}
              ref={ref => data[v.fieldkey] = ref}

            >
              {v.options && v.options.map((item, key) =>
                <MenuItem className="select-menu-item w-100 input_bx" key={item.id} value={item}>{item.optionvalue}</MenuItem>
              )}
            </SelectValidator>
            {/* </FormControl> */}
          </Grid>
          )
        }
      }
      if (v.fieldtype.id == '5') {//multi dropdown
        var multiSelectedVal = [];
        if (data.state.fieldsObj[v.fieldkey] && data.state.fieldsObj[v.fieldkey].values && data.state.fieldsObj[v.fieldkey].values.length > 0) {
          multiSelectedVal = v.options.filter(row => data.state.fieldsObj[v.fieldkey].values.filter(val => val.id == row.id).length);
        }

        fieldsArray.push(<Grid item xs={12}>
          {/* <FormControl className="w-100 input_bx"> */}
          <InputLabel>{v.fieldlabel}</InputLabel>
          <Autocomplete
            multiple
            value={multiSelectedVal}
            disabled={v.recordeditdefaultvalue == 3 ? true : false}
            name={v.fieldkey}
            onChange={(event, value) => data.handleChange({ fieldid: v.id, values: value }, v.fieldkey, 'allowSubmitChange')}
            id={v.id}
            options={v.options}
            getOptionLabel={option => option.optionvalue}
            renderInput={params => (
              <TextValidator
                ref={ref => data[v.fieldkey] = ref}
                onBlur={(event) => data.focusOutSubmitForm(event, v.id, v.fieldkey)}
                {...params}
                variant="standard"
                // label={v.fieldlabel}
                placeholder={"Add " + v.fieldlabel}
                fullWidth
                className="w-100 input_bx"
              />
            )}
          />
          {/* </FormControl> */}
        </Grid>
        )
      }
      if (v.fieldtype.id == '3') {//checkbox field
        fieldsArray.push(<Grid item xs={12} className="checkbox-margin-18">
          <FormControl className="w-100 input_bx">
            <FormControlLabel
              control={
                <Checkbox
                  name={v.fieldkey}
                  id={v.id}
                  checked={(data.state.fieldsObj[v.fieldkey] && data.state.fieldsObj[v.fieldkey].leadvalue == "1") ? true : false}
                  onChange={(event, value) => data.handleChange({ fieldid: v.id, leadvalue: value ? "1" : "0" }, v.fieldkey, 'allowSubmitChange')}
                  value={data.state.fieldsObj[v.fieldkey] ? data.state.fieldsObj[v.fieldkey].leadvalue : ""}
                  color="primary"
                />
              }
              label={<span className="font-size-13">{v.fieldlabel}</span>}

            />
          </FormControl>
        </Grid>
        )
      }
      if (v.fieldtype.id == '8') {//datepicker field
        var dtFormat = "MM/dd/yyyy";
        var selectedDate = data.state.selectedDate;
        if (data.state.fieldsObj[v.fieldkey]) {
          selectedDate = data.state.fieldsObj[v.fieldkey].values
        }

        if (data.state.userSettings != "") {
          dtFormat = data.state.userSettings.dateformat;
          dtFormat = dtFormat.replace("DD", "dd").replace("YYYY", "yyyy");
        }

        fieldsArray.push(<Grid item xs={12} >
          <MuiPickersUtilsProvider utils={DateFnsUtils}>
            <FormControl className="w-100 input_bx">
              <KeyboardDatePicker
                label={v.fieldlabel}
                format={dtFormat}
                placeholder={dtFormat}
                error={(selectedDate == "Invalid Date") ? true : false}
                value={selectedDate}
                onChange={(event, value) => data.handleChange({ fieldid: v.id, values: event == "Invalid Date" ? "Invalid Date" : event }, v.fieldkey, 'allowSubmitChange')}
                KeyboardButtonProps={{
                  'aria-label': 'change date',
                }}
                helperText={(selectedDate == "Invalid Date") ? "Please enter a valid date." : ""}

              />
            </FormControl>
          </MuiPickersUtilsProvider>
        </Grid>
        )
      }
    }
  })

  return fieldsArray;
}