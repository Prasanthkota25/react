import { Component, ViewChild } from '@angular/core';
import { routerTransition } from '../router.animations';
import { FormBuilder, Validators } from '@angular/forms';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { DatePipe } from '@angular/common';

import { LeaveService } from '../services/leaveService.service';
import { EmployeeService } from '../services/employeeService.service';
import { AlertService } from '../services/alertService.service';
import { SnackBarMessageService } from '../services/snack-bar-message.service';
import { Router } from '@angular/router';
import { UtilityService } from '../services/utilityService.service';

import { EmailActionType, LeaveStatus, LeaveType } from '../models/constantsMessagesModel';
import { EmployeeMaster } from '../models/employeeMaster';

@Component({
  selector: 'app-apply-leave',
  templateUrl: './apply-leave.component.html',
  styleUrls: ['./apply-leave.component.css'],
  providers: [AlertService, EmployeeService, EmployeeMaster, LeaveService, SnackBarMessageService, DatePipe],
  animations: [routerTransition()]
})
export class ApplyLeaveComponent {

  constructor(
    _formBuilder,
    _liveAnnouncer,
    _leaveService,
    snackBarMessageService,
    _employeeService,
    _alertService,
    router,
    _utilityService,
    datePipe
  ) {
    this._formBuilder = _formBuilder;
    this._liveAnnouncer = _liveAnnouncer;
    this._leaveService = _leaveService;
    this.snackBarMessageService = snackBarMessageService;
    this._employeeService = _employeeService;
    this._alertService = _alertService;
    this.router = router;
    this._utilityService = _utilityService;
    this.datePipe = datePipe;

    this.UID = parseInt(localStorage.getItem("UID"));
    this.TenantMasterId = parseInt(localStorage.getItem("tenantMasterId"));

    this.initializeApplyLeaveForm();

    const retrievedObject = localStorage.getItem('loadEmployeeDetailsById');
    this.employeeMaster = JSON.parse(retrievedObject);
  }

  ngOnInit() {
    this.getStaticMaster();
    this.GetHolidayList(this.TenantMasterId, this.employeeMaster.unitLocationId);
    this.getEmployeeDetailsById(this.UID);
    this.LoadEmployeeLeaveGridforPagination(this.UID, this.PageNumber, this.PageSize);
    this.GetResignationMasterDataByUID(this.UID);

    this.fromDateFilter = null;
    this.toDateFilter = null;
    this.currYear = new Date().getFullYear();
  }

  initializeApplyLeaveForm() {
    this.applyLeaveForm = this._formBuilder.group({
      fullName: ['', Validators.required],
      leaveType: ['', Validators.required],
      leaveBalance: [''],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      session: [''],
      noOfDays: [''],
      managerName: ['', Validators.required],
      address: ['', Validators.required],
      contactNumber: ['', Validators.required],
      leaveccto: [''],
      employeeRemarks: ['', Validators.required],
      approvedCompOffDates: ['']
    });
  }

  toggleShowApproverRemarks(element) {
    element.showApproverRemarks = !element.showApproverRemarks;
  }

  toggleShowReason(element) {
    element.showReason = !element.showReason;
  }

  isCurrentYear(element) {
    const date = new Date(element.leaveTransactionList.startDate);
    return date.getFullYear() == this.currYear;
  }

  nextPage() {
    this.PageNumber++;
    this.LoadEmployeeLeaveGridforPagination(this.UID, this.PageNumber, this.PageSize);
  }

  previousPage() {
    this.PageNumber--;
    this.LoadEmployeeLeaveGridforPagination(this.UID, this.PageNumber, this.PageSize);
  }

  changePageData(pageSize) {
    this.PageSize = parseInt(pageSize);
    this.LoadEmployeeLeaveGridforPagination(this.UID, this.PageNumber, this.PageSize);
  }

  announceSortChange(sortState) {
    if (sortState.direction) {
      this._liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this._liveAnnouncer.announce('Sorting cleared');
    }
  }

  backClick() {
    window.open(this._utilityService.redirectURL("home"), "_self");
  }

  // ==========================
  // SERVICE CALL WRAPPERS
  // ==========================

  getEmployeeDetailsById(uid) {
    this._employeeService.loadEmployeeDetailsById(uid).subscribe(result => {
      this.EmployeeResult = result;
      this.LoadLeaveTypes();
    });
  }

  LoadEmployeeLeaveGridforPagination(uid, page, pageSize) {
    this._leaveService.loadEmployeeLeaveListforPagination(uid, page, pageSize)
      .subscribe(result => {
        this.dataSource = new MatTableDataSource(result);
      });
  }

  GetHolidayList(tenantMasterId, unitLocationId) {
    this._leaveService.getAllHolidays(tenantMasterId, unitLocationId)
      .subscribe(result => {
        this.HolidayList = result;
        this.HLList = result;
      });
  }

  getStaticMaster() {
    this.RoleTypeName = 'LEAVETARGETDATE';
    this._leaveService.getStaticMasterData(this.RoleTypeName)
      .subscribe(result => {
        if (result) {
          this.maxDate = new Date(result.maxDate);
          this.minDate = new Date(result.minDate);
          this.CurrentYear = parseInt(result.year);

          this.GetHolidayListbyPhysicalLocation(
            this.TenantMasterId,
            this.employeeMaster.physicalLocationId
          );
        }
      });
  }

  // ==========================
  // DATE HANDLING
  // ==========================

  onFromDateChanged(type, event) {
    this.FromDate = event.value;
    this.minToDate = event.value;
    this.CalculateNumDays();
  }

  onToDateChanged(type, event) {
    this.ToDate = event.value;
    this.CalculateNumDays();
  }

  CalculateNumDays() {
    if (this.FromDate && this.ToDate) {
      let diff = this._leaveService.workingDaysBetweenDates(
        this.FromDate,
        this.ToDate,
        this.leaveType
      );
      this.daysofleave = diff;
    }
  }

  // ==========================
  // SUBMIT
  // ==========================

  onLeaveSubmit(form) {
    if (form.invalid) return;

    const LeaveObj = {
      leaveBalanceId: this.leaveBalanceId,
      startDate: new Date(form.value.startDate),
      endDate: new Date(form.value.endDate),
      noOfDays: this.daysofleave,
      contactNumber: form.value.contactNumber,
      address: form.value.address,
      employeeRemarks: form.value.employeeRemarks,
      uid: this.UID,
      managerUID: this.managerUID,
      status: LeaveStatus.Applied
    };

    this._leaveService.AddLeaveTransaction(LeaveObj)
      .subscribe(result => {
        this.snackBarMessageService.openSucessMsg("Leave applied successfully");
        this.ngOnInit();
      });
  }

  // ==========================
  // RESET
  // ==========================

  ResetApplyLeave() {
    this.ngOnInit();
    this.applyLeaveForm.reset();
    this.selectedEmployee = [];
    this.daysofleave = null;
    this.FromDate = null;
    this.ToDate = null;
  }
}