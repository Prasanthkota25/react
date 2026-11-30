import { Component, ViewChild } from '@angular/core';
import { routerTransition } from '../router.animations';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatSort, Sort } from '@angular/material/sort';
import { ApprovedCompOff, EmployeeLeaveData, InitiateResiginitionModel, LeaveHistory,  LeaveTransaction, LeaveTransactionList } from '../models/leaveModel';
import { MatTableDataSource } from '@angular/material/table';
import { EmployeeMaster } from '../models/employeeMaster';
import { LeaveService } from '../services/leaveService.service';
import { EmployeeService } from '../services/employeeService.service';
import { AlertService } from '../services/alertService.service';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { EmailActionType, LeaveStatus, LeaveType } from '../models/constantsMessagesModel';
import { EmailDetails } from '../models/emailModel';
import { MatPaginator } from '@angular/material/paginator';
import { SnackBarMessageService } from '../services/snack-bar-message.service';
import { Router } from '@angular/router';
import { UtilityService } from '../services/utilityService.service';
import { DatePipe } from '@angular/common';

const LEAVE_HISTORY: LeaveHistory[] = [
  { leaveName: 'Privilege Leave', startDate: '20 May 2024', endDate: '20 May 2024', noOfDays: 1, statusValue: 'Applied', requestType: 'Leave Request', employeeRemarks: 'Privilege Leave', approvalRemarks: 'ok' }
]

@Component({
  selector: 'app-apply-leave',
  templateUrl: './apply-leave.component.html',
  styleUrls: ['./apply-leave.component.css'],
  providers: [AlertService, EmployeeService, EmployeeMaster, LeaveService, SnackBarMessageService, DatePipe],
  animations: [routerTransition()]
})
export class ApplyLeaveComponent {
  public isLoadingResults: boolean;
  applyLeaveForm: FormGroup;
  address: string;
  contactNumber: string;
  leaveccto: string;
  employeeRemarks: string;
  PageNumber: number = 1;
  //private paginator: MatPaginator;
  PageSize: number = 100;
  minDate: Date;
  minToDate: Date;
  Year: Number;
  EmployeeResult: EmployeeMaster = new EmployeeMaster();
  public userName: string; managerName: string; leaveBalance: number; leaveBalanceId: number; leaveType: string;
  public startDate: Date;
  public endDate: Date;
  public LeaveTypeId: number;
  public selectedEmployee: EmployeeMaster[] = [];
  employeeID: Number;
  employee: string;
  RoleTypeName: string;
  maxDate: Date;
  EmpLeaveStatus: number = LeaveStatus.Applied;//default leave status is 1 (apply leave)
  approvalRemarks: string;
  public managerUID: any;
  public leaveid: number = 0;
  requestType: string; statusValue: string;
  resignationdate: string = null;
  canceldaysofleave: number;
  canceladdress: string;
  cancelcontactNumber: string;
  cancelemployeeRemarks: string;
  noofholidayeligible: number = 0;
  eligibilityHoliday: any[];
  isohautoapply: boolean = false;
  initiateResiginitionModelObj: InitiateResiginitionModel = new InitiateResiginitionModel();
  maxLength = 20;
  showApproverRemarks = false;
  showReason = false;
  DaysCheck_MaternityLeave: number;
  isCompOff: boolean = false;
  selectedDateOfWork: any=null;
  fromDateFilter: ((date: Date | null) => boolean) | null = null;
  toDateFilter: ((date: Date | null) => boolean) | null = null;

  toggleShowApproverRemarks(element: any): void {
    element.showApproverRemarks = !element.showApproverRemarks;
  }

  toggleShowReason(element: any): void {
    element.showReason = !element.showReason;
  }

  displayedColumns: string[] = ['leaveName',  'startDate', 'endDate', 'statusValue', 'requestType', 'noOfDays', 'employeeRemarks', 'approvalRemarks', 'action'];
  dataSource = new MatTableDataSource<LeaveTransactionList>();
  public UID: number;
  public LeaveTypeList: EmployeeLeaveData[];
  approvedCompOffList: ApprovedCompOff[];
  public employeeMaster: EmployeeMaster = new EmployeeMaster();
  public EmployeeLeaveList: LeaveTransactionList[];
  public HolidayList: any[]; public HLList:any[]=[]
  public CCToList: EmployeeMaster[];
  public hidesession: boolean = true; startSession: number; endSession: number;
  public FormAction: string = "Add";
  TenantMasterId: number;
  editpageflag: boolean = false;
  cancelstartDate: Date;
  cancelendDate: Date;
  @ViewChild(MatSort) sort: MatSort;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public DdlValue: string;
  public sessionId: number;
  public disableSession: boolean;
  public editdisableSession: boolean=false ;
  @ViewChild('form') form;
  ButtonText: string = "Submit";
  iconTxt: string = "fa-file-export";
  public disableonCancel: boolean = false;
  IsCancelLeaveRequest: boolean = false;
  CurrentYear: number;
  currYear: number =0;
  //@ViewChild(MatSort) set matSort(ms: MatSort) {
  //  this.sort = ms;
  //  this.ngAfterViewInit();
  //}
  //@ViewChild(MatPaginator) set matPaginator(mp: MatPaginator) {
  //  this.paginator = mp;
  //  this.ngAfterViewInit();
  //}

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sortingDataAccessor = (item, property) => {
      switch (property) {
        case 'leaveName': return item.leaveName ? item.leaveName.toString().toLowerCase().trim() : '';
        case 'startDate': return item.leaveTransactionList.startDate ? item.leaveTransactionList.startDate.toLocaleString() : '';
        case 'endDate': return item.leaveTransactionList.endDate ? item.leaveTransactionList.endDate.toLocaleString() : '';
        case 'status': return item.leaveTransactionList.statusValue ? item.leaveTransactionList.statusValue.toString().toLowerCase().trim() : '';
        case 'transactionType': return item.leaveTransactionList.requestType ? (item.leaveTransactionList.requestType == 'Leave Application' ? 'Leave Request' : 'Cancel Request').toString().toLowerCase().trim() : '';
        case 'nofd': return item.leaveTransactionList.noOfDays;
        case 'employeeRemarks': return item.leaveTransactionList.employeeRemarks ? item.leaveTransactionList.employeeRemarks.toString().toLowerCase().trim() : '';
        case 'approvalRemarks': return item.leaveTransactionList.approvalRemarks ? item.leaveTransactionList.approvalRemarks.toString().toLowerCase().trim() : '';
        default: return item.leaveName;
      }
    };
    this.dataSource.sort = this.sort;
    this.selectedEmployee = [];
  }
  isCurrentYear(element: any): boolean {
    const date = new Date(element.leaveTransactionList.startDate);
    return date.getFullYear() == this.currYear;
  }
  ngOnInit() {
    //this.getFullYear();
    //this.CheckIfLeaveAppliedAlready();
    this.getStaticMaster();
    this.GetHolidayList(this.TenantMasterId, this.employeeMaster.unitLocationId);
    //this.LoadEmployeeLeaveGrid(this.UID);
    this.getEmployeeDetailsById(this.UID);
    this.LoadEmployeeLeaveGridforPagination(this.UID,this.PageNumber,this.PageSize);
    this.GetResignationMasterDataByUID(this.UID);
    this.fromDateFilter = null;
    this.toDateFilter = null;
    this.currYear = new Date().getFullYear();
  }
  constructor(private _formBuilder: FormBuilder,
    private _liveAnnouncer: LiveAnnouncer,
    private _leaveService: LeaveService,
    private snackBarMessageService: SnackBarMessageService,
    private _employeeService: EmployeeService,
    private _alertService: AlertService,
    private router: Router,
    private _utilityService: UtilityService,
    private datePipe: DatePipe,

  ) {
    this.UID = parseInt(localStorage.getItem("UID"))
    this.TenantMasterId = parseInt(localStorage.getItem("tenantMasterId"))
    this.initializeApplyLeaveForm();
    var retrievedObject = localStorage.getItem('loadEmployeeDetailsById');
    this.employeeMaster = JSON.parse(retrievedObject);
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
      approvedCompOffDates:['']
    });
  }

  nextPage() {
    this.PageNumber = this.PageNumber + 1;
    this.LoadEmployeeLeaveGridforPagination(this.UID, this.PageNumber, this.PageSize);
    

  }
  previousPage() {
    this.PageNumber = this.PageNumber - 1;
    this.LoadEmployeeLeaveGridforPagination(this.UID, this.PageNumber, this.PageSize);
    
  }

  backClick() {
    (window).open(this._utilityService.redirectURL("home"), "_self");
  }

  changePageData(pageSize: string) {
    
    //const pageSizeNumber: number = parseInt(pageSize)
     //this.PageSize = pageSizeNumber
    //this.PageNumber = 1;
    this.PageSize = parseInt(pageSize);
    this.LoadEmployeeLeaveGridforPagination(this.UID, this.PageNumber, this.PageSize);
    
  }

  announceSortChange(sortState: Sort) {
    if (sortState.direction) {
      this._liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this._liveAnnouncer.announce('Sorting cleared');
    }
  }


  LoadLeaveTypes() {
    this.isLoadingResults = true;
    this._leaveService.loadLeaveTypes(this.UID).subscribe(result => {
      this.LeaveTypeList = result;
      //console.log(result)
      if (this.employeeMaster.gender == "Male") {
        this.LeaveTypeList = this.LeaveTypeList.filter(x => x.leaveConfiguraionId != 5 && x.leaveConfiguraionId != 2)
      }
      else if (this.employeeMaster.gender == "Female") {
        this.LeaveTypeList = this.LeaveTypeList.filter(x => x.leaveConfiguraionId != 7)
      }
      if (this.initiateResiginitionModelObj.employeeUID == this.employeeMaster.uid) {
        
        if (this.initiateResiginitionModelObj.resignationStatus != 'REVOKEDBYEMPLOYEE' || 'REVOKEDBYHR' || 'REVOKEDBYMANAGER' || 'REVOKEDBYEMPLOYEEWITHAPPROVAL') {
          this.LeaveTypeList = this.LeaveTypeList.filter(x => x.leaveConfiguraionId != 33)
        }
      }
      else this.LeaveTypeList
      
      this.isLoadingResults = false;
    }, error => {
      this.isLoadingResults = false;
      console.log(error);
    });
  }

  //Employee Leave details grid 
  LoadEmployeeLeaveGrid(UID: number) {
    this.isLoadingResults = true;
    this._leaveService.loadEmployeeLeaveList(UID).subscribe(result => {
      if (result != null) {
        // this.EmployeeLeaveList = result;
        this.dataSource.data = result;
        //console.log(result)
        this.isLoadingResults = false;
      }
    }, error => console.error(error));
  }

  //Employee Leave details grid 
  LoadEmployeeLeaveGridforPagination(UID: number,page:number,pageSize:number) {
    this.isLoadingResults = true;
    this._leaveService.loadEmployeeLeaveListforPagination(UID, page,pageSize).subscribe(result => {
      if (result != null) {
        // this.EmployeeLeaveList = result;
        this.dataSource.data = result;
        //console.log(this.dataSource.data)
        this.isLoadingResults = false;
      }
    }, error => console.error(error));
  }


  getEmployeeDetailsById(uid: any) {
    this.isLoadingResults = true;
    this._employeeService.loadEmployeeDetailsById(uid).subscribe(result => {
      this.isLoadingResults = false;
      if (result != null) {
        this.EmployeeResult = result;
        this.LoadLeaveTypes();
        this.managerUID = this.EmployeeResult.managerUID;
        //console.log(this.EmployeeResult);
      }
    }, error => {
      this.isLoadingResults = false;
      console.log(error);
    });
  }

  LeaveTypeChangeEvent(leaveConfiguraionId: number) {
    //var leaveConfiguraionId = this.applyLeaveForm.value.leaveType;
    let filteredlist = this.LeaveTypeList.filter(option => option.leaveConfiguraionId == leaveConfiguraionId)[0];
    if (filteredlist != null) {
      if (filteredlist.leaveName == 'Casual / Sick Leave' || filteredlist.leaveName == 'Privilege Leave') {
        this.hidesession = false;
        this.applyLeaveForm.get('approvedCompOffDates').clearValidators();
      }
      if (filteredlist.leaveName == 'Comp-Off Leave') {
        this.hidesession = true;
        this.isCompOff = true;
        this.applyLeaveForm.get('approvedCompOffDates').setValidators([Validators.required]);
        this.applyLeaveForm.patchValue({
          startDate: '', endDate:''
        })
        this.GetApprovedLeaveCompOffDetails();
      }
      else {
        this.isCompOff = false;
        this.hidesession = true;
        this.applyLeaveForm.get('approvedCompOffDates').clearValidators();
      }
      this.applyLeaveForm.get('approvedCompOffDates').updateValueAndValidity();

      this.leaveBalance = filteredlist.balanceLeaves;
      this.leaveBalanceId = filteredlist.leaveBalanceId;
      this.leaveType = filteredlist.leaveName;
      this.startDate = null; this.endDate = null;//reset date fields on leave type change event           
      this.daysofleave = null;
      this.fromDateFilter = null;
      this.toDateFilter = null;
      this.compOffRequestMasterId = 0;
      this.selectedDateOfWork = null;
    }
  }
  CompOffChangeEvent(e: any) {
    this.selectedDateOfWork = e;
    this.fromDateFilter = this.comOffFilter;
    this.toDateFilter = this.toCompOffDateFilter;

  }
  comOffFilter = (date: Date | null): boolean => {
    if (!date) return false;
    let compOffDate = new Date(this.selectedDateOfWork);
    compOffDate.setDate(compOffDate.getDate() + 1);
    const dateAfter60Days = new Date(compOffDate);
    dateAfter60Days.setDate(dateAfter60Days.getDate() + 60);
    if (date >= compOffDate && date <= dateAfter60Days) {
      var isHoliday = this.HLList.some(c => this.datePipe.transform(c.holidayDate, 'dd/MM/yyyy') == this.datePipe.transform(date, 'dd/MM/yyyy'));
      if (isHoliday == true) {
        return false;
      }
      const day = date.getDay(); // 0 = Sunday, 6 = Saturday
      if (day === 0 || day === 6) {
        return false;
      }
      else {
        return true;
      }
    }
    else {
      return false;
    }
  };
  toCompOffDateFilter = (date: Date | null): boolean => {
    if (!date) return false;
    else {
      return date.toDateString() === new Date(this.startDate).toDateString();
    }
  };
  public filteredList: EmployeeMaster[] = [];
  public selected: EmployeeMaster[] = [];

  filter(val): any {

    if (val == "" || val == undefined || val.length == 0) {
      val = this.leaveccto;
    }
    if (val !== "" && val.length >= 3) {
      this._employeeService.getEmployeesFilterByNameNumber(val).subscribe(result => {
        if (result.length > 0) {
          if (result[0].employeeNo == null) {
            this.leaveccto = null;
            this.applyLeaveForm.get('leaveccto').patchValue('');
            this.applyLeaveForm.get('leaveccto').updateValueAndValidity();
            this.filteredList.length = 0; //empty dropdown list if no records found
            this.snackBarMessageService.openWarnMsg('No records found');
          } else {
            this.CCToList = result;
            this.filteredList = this.CCToList.filter(function (el: any) {
              return (el.fullName.toLowerCase().indexOf(val.toLowerCase()) > -1 || el.employeeNo.toString().toLowerCase().indexOf(val.toLowerCase()) > -1);
            }.bind(this));
          }
        }
      }, error => console.error(error));
    }
  }

  removeEmployee(item: EmployeeMaster) {
    this.selectedEmployee = this.selectedEmployee.filter(emp =>
      emp.employeeNo !== item.employeeNo || emp.fullName !== item.fullName);
    if (this.selectedEmployee.length === 0) {
      this.employee = null;
    }
  }
  selectEmployee(item: EmployeeMaster) {
    var obj = this.selectedEmployee.find(function (obj) { return obj.uid == item.uid; });
    /*}*/

    if (obj == null || obj == undefined) {
      this.selectedEmployee.push(item);
      this.employee = item.fullName;
      this.employeeID = item.uid;
      //console.log(this.selectedEmployee);


    }
    else 
      this.snackBarMessageService.openWarnMsg('User already exists');

    this.filteredList = [];
    this.leaveccto = '';
  }

  //function to return ccto email list 
  getccNameslst(ActionType: string): string {
    let namelst: string = '';
    if (ActionType == "Add") {
      for (var i = 0; i < this.selectedEmployee.length; i++) {
        if (this.selectedEmployee[i].employeeNo !== 0) {
          namelst += this.selectedEmployee[i].officeEmailId + ';';
        }
      }
    } else if (ActionType == "Update") {
      namelst = this.leaveccto;
    }
    return namelst;
  }
  //Calculate number of days leave starts here
  public FromDate: Date;
  public ToDate: Date;
  public daysofleave: number;

  onFromDateChanged(type: string, event: MatDatepickerInputEvent<Date>) {
    let endDate: Date;
    endDate = this.applyLeaveForm.get('endDate').value;
    this.FromDate = event.value;
    this.minToDate = event.value;
    if (this.isCompOff) {
      let flag = this.CheckIfCompOffAlready();
      if (flag == true) {
        this.ToDate = new Date(
          event.value.getFullYear(),
          event.value.getMonth(),
          event.value.getDate()
        );;
        this.endDate = this.ToDate;
        if (this.ToDate) {
          this.ToDate.setHours(23, 59, 59, 999);
          this.CalculateNumDays();

        }
      }
      this.toDateFilter = this.toCompOffDateFilter;
    }
    else {
      this.toDateFilter = null;
      this.daysofleave = null;
    }
    if (endDate && this.FromDate && this.FromDate > endDate) {
      this.snackBarMessageService.openWarnMsg('The "To Date" should be later than the "From Date"');
      this.applyLeaveForm.patchValue({ endDate: "" });
      return;
    }
    if (!this.CheckIfLeaveAppliedAlready()) {
      this.CalculateNumDays();

    }
    if (this.ToDate) {
      if (this.FromDate.getDate() == this.ToDate.getDate()) {
        this.applyLeaveForm.patchValue({ Session: 3 });
        this.DdlValue = '3';
        this.disableSession = false;
        this.sessionId = 3;
        this.SessionChangeEvent();
      }
      else {
        this.DdlValue = '0';
        this.disableSession = true;
      }
    }

    if (this.daysofleave == null || this.daysofleave == undefined) {

    }
    else {
      sessionStorage.setItem("validateinspectnoofdays", this.daysofleave.toString());
    }
  }

  onToDateChanged(type: string, event: MatDatepickerInputEvent<Date>) {

    this.ToDate = event.value;
    if (this.FromDate) {
      this.FromDate.setHours(0, 0, 0, 1);
    }

    if (this.ToDate) {
      this.ToDate.setHours(23, 59, 59, 999);
    }

    if (this.FromDate > this.ToDate && this.ToDate != undefined && this.FromDate != undefined) {
      this.snackBarMessageService.openWarnMsg('The "From Date" should not be later than the "To Date"');
      this.applyLeaveForm.patchValue({ startDate: "" });
      this.startDate = null;
      this.endDate = null;
      this.applyLeaveForm.patchValue({ startDate: null });
      this.applyLeaveForm.patchValue({ endDate: null });
      return;
    }
    if (this.FromDate != null && this.ToDate != null && this.FromDate != undefined && this.ToDate != undefined)
    { 
    if (this.FromDate.getDate() == this.ToDate.getDate()) {
      this.applyLeaveForm.patchValue({ Session: 3 });
      this.DdlValue = '3';
      this.disableSession = false;
      this.sessionId = 3;
      if (this.leaveType == "Casual / Sick Leave" || this.leaveType == "Privilege Leave") {
        this.hidesession = false;
      }
      this.SessionChangeEvent();
    }
    else {

      this.DdlValue = '0';
      this.disableSession = true;
      this.hidesession = true;
    }

  }
    if (!this.CheckIfLeaveAppliedAlready()) {
      this.CalculateNumDays();

    }
    
    if (this.daysofleave == null || this.daysofleave == undefined) {

    }
    else {
      sessionStorage.setItem("validateinspectnoofdays", this.daysofleave.toString());
    }
  }

  SessionChangeEvent() {

    if (this.sessionId == 1 || this.sessionId == 2) {
      if (this.leaveType == LeaveType.PrevilegeLeave || this.leaveType == LeaveType.CasualLeave || this.leaveType == LeaveType.PaternityLeave) {
        let diff = this._leaveService.workingDaysBetweenDates(this.FromDate, this.ToDate, this.leaveType);
        if (diff > 0) {
          this.daysofleave = 0.5;
          this.CheckIfLeaveAppliedAlready();
        }
        else {
          this.daysofleave = 0;
          this.disableSession = true;
          this.snackBarMessageService.openWarnMsg("Leave cannot be applied on a holiday");
        }
      }
    }
    else if (this.sessionId == 0) {
      this.CalculateNumDays();
    }
    else if (this.sessionId == 3) {
      this.CalculateNumDays();
      this.CheckIfLeaveAppliedAlready();
    }
    sessionStorage.setItem("validateinspectnoofdays", this.daysofleave.toString());
  }
  CheckIfCompOffAlready(): boolean {
    let DisplayMessage: string;
    for (let i = 0; i < this.approvedCompOffList.length; i++) {
      if (this.FromDate!=null && new Date(this.approvedCompOffList[i].dateOfWork).toDateString() == this.FromDate.toDateString()) {
        this.applyLeaveForm.patchValue({ startDate: null });
        this.applyLeaveForm.patchValue({ endDate: null });
        DisplayMessage='This Date is already Comp-Off!'
        break;
      }
     
    }
    if (DisplayMessage) {
      this.startDate = null;
      this.endDate = null;
      this.daysofleave = null;
      this.snackBarMessageService.openWarnMsg(DisplayMessage);
      return false;
    }
    else {
      return true;
    }
  }

  CheckIfLeaveAppliedAlready(): boolean {
    if (this.FormAction != "Update") {
      let fromDate = this.FromDate;
      let toDate = this.ToDate;
      let leaveId = this.leaveBalanceId;
      let DisplayMessage: string;


      if (!this.leaveBalanceId) {
        this.startDate = null; this.endDate = null;
        this.snackBarMessageService.openWarnMsg("Please select leave type");
        return true;
      }

      let fd = new Date();
      let ld = new Date();
      let status = 0;

      if (this.FromDate != null && this.ToDate != null) {
        fromDate.setHours(0, 0, 0, 1);
        toDate.setHours(0, 0, 0, 1);
        let LeaveApplied = LeaveStatus.Applied;
        let LeaveApproved = LeaveStatus.Approved;
        //let LeaveStatusCancel = "Cancel Application";

        for (var i = 0; i < this.dataSource.data.length; i++) {
          fd = new Date(this.dataSource.data[i].leaveTransactionList.startDate);
          ld = new Date(this.dataSource.data[i].leaveTransactionList.endDate);
          status = this.dataSource.data[i].leaveTransactionList.status;

          fd.setHours(0, 0, 0, 1);
          ld.setHours(0, 0, 0, 1);
          
          if (((fromDate >= fd && fromDate <= ld) || (toDate >= fd && toDate <= ld) || (fromDate <= fd && toDate >= ld))
            && (this.dataSource.data[i].leaveTransactionList.status == LeaveApplied || this.dataSource.data[i].leaveTransactionList.status == LeaveApproved)) {

            if ((this.dataSource.data[i].leaveTransactionList.requestType == "Cancel Application") && (this.dataSource.data[i].leaveTransactionList.status == LeaveApplied)) {
              DisplayMessage = "You have already applied for leave cancellation on the selected date";
              this.startDate = null;
              this.endDate = null;
              this.applyLeaveForm.patchValue({ startDate: null });
              this.applyLeaveForm.patchValue({ endDate: null });
              break;
            } else {
              DisplayMessage = "Leave already applied for selected date";
              this.startDate = null;
              this.endDate = null;
              this.applyLeaveForm.patchValue({ startDate: null });
              this.applyLeaveForm.patchValue({ endDate: null });
              break;
            }

          }
          
        }

        
      }

      if (DisplayMessage) {
        this.startDate = null;
        this.endDate = null;
        this.daysofleave = null;
        this.snackBarMessageService.openWarnMsg(DisplayMessage);
        return true;
      }
      return false;
    }
    return false;
  }

  CalculateNumDays() {
    if (this.FromDate != null && this.ToDate != null) {
      let diff = this._leaveService.workingDaysBetweenDates(this.FromDate, this.ToDate, this.leaveType);
      if (diff == 0) {
        this.disableSession = true;
      }
      if (this.leaveType == LeaveType.MaternityLeave || this.leaveType == LeaveType.MiscarriageLeave) {
        this.daysofleave = diff;
      }
      else {
        // let diff = this._leaveService.workingDaysBetweenDates(this.FromDate, this.ToDate, this.leaveType);
        if (this.leaveType == LeaveType.PrevilegeLeave || this.leaveType == LeaveType.CasualLeave) {
          let holidayNum = this.checkHolidayExist(this.FromDate, this.ToDate);
          let days = diff - holidayNum;
          if (days == 0 && holidayNum > 0) {
            this.snackBarMessageService.openWarnMsg("Leave cannot be applied on a holiday");
          }
          diff = days;
        }
        if (this.leaveType == LeaveType.LOP && diff >= 1) {
          this.isLoadingResults = true;
          this._leaveService.calculateLOP(this.FromDate, this.ToDate).subscribe(result => {
            if (result != null)
              this.daysofleave = result.noOfLOPDays;
            sessionStorage.setItem("validateinspectnoofdays", result.noOfLOPDays.toString());
            this.isLoadingResults = false;
          });
        }
        else {
          this.daysofleave = diff;
        }
      }
      if (this.daysofleave == -1) {
        this.daysofleave = 0;
      }
      this.InvokeValidationChanges();
    }
  }


  CalculateNumDaysFor_Maternityleave() {
    if (new Date(this.employeeMaster.dateOfJoining) != null && this.FromDate != null) {
      let diff = this._leaveService.workingDaysBetweenDates_MaternityLeave(new Date(this.employeeMaster.dateOfJoining), this.FromDate);
      this.DaysCheck_MaternityLeave = diff;
     
    }
  }



  checkHolidayExist(frmDate: any, endDate: any): number {
    let fDate, lDate, cDate;
    fDate = Date.parse(frmDate);
    lDate = Date.parse(endDate);
    let numholiday: number = 0;
    for (var d = 0; d < this.HolidayList.length; d++) {
      cDate = Date.parse(this.HolidayList[d].holidayDate);
      let inRange = cDate <= lDate && cDate >= fDate;
      if (inRange)
        numholiday = numholiday + 1;
    }
    return numholiday;
  }

  //set min and max conditional validation on change event
  InvokeValidationChanges() {
    if (this.leaveType != LeaveType.LOP) {
      this.applyLeaveForm.get('noOfDays').setValidators([Validators.required, Validators.max(this.leaveBalance), Validators.min(0.5)]);
      this.applyLeaveForm.get('noOfDays').updateValueAndValidity();
      if (this.daysofleave) {
        if (this.daysofleave > this.leaveBalance) {
          this.snackBarMessageService.openWarnMsg('The number of leaves should not exceed the leave balance');
          this.applyLeaveForm.get('noOfDays').setValue('');
        }
      }
    }
  }

  //function to get holiday list
  GetHolidayListbyPhysicalLocation(tenantMasterId: number, unitLocationId: number) {
    this.isLoadingResults = true;
    //console.log(this.minDate);
    this._leaveService.getAllHolidaysByPhysicalLocation(tenantMasterId, unitLocationId, this.UID, this.minDate.getFullYear()).subscribe(result => {
      if (result.authenticated == true)

        this.HolidayList = result.datalist;
      this.isLoadingResults = false;
    }, error => {
      this.isLoadingResults = false;
      console.log(error);
    });
  }

  getStaticMaster() {
    this.RoleTypeName = 'LEAVETARGETDATE';
    this._leaveService.getStaticMasterData(this.RoleTypeName).subscribe(result => {
      if (result != null) {
        var RoleName = result;
        //console.log(RoleName);
        if (RoleName != null) {
          this.maxDate = new Date(RoleName.maxDate);
          this.minDate = new Date(RoleName.minDate);
          this.minToDate = new Date(RoleName.minDate);
          this.CurrentYear = parseInt(RoleName.year);
          //console.log(this.maxDate);
          this.GetHolidayListbyPhysicalLocation(this.TenantMasterId, this.employeeMaster.physicalLocationId);
        }
      }
      this.isLoadingResults = false;
    }, error => {
      this.isLoadingResults = false;
    });
  }


  //Submit Apply leave form for add and update    
  Objt: any;
  onLeaveSubmit(applyLeaveForm: FormGroup)
  {
    if (this.FormAction == "Add") {
      if (applyLeaveForm.value.session == "1") {
        this.startSession = 1;
        this.endSession = 0;
      }
      else if (applyLeaveForm.value.session == "2") {
        this.startSession = 0;
        this.endSession = 1;
      }
      else {
        this.startSession = 1;
        this.endSession = 1;
      }
      //this.isohautoapply = this.checkholidayeligibility(); 
    }

    // checking for maternity leave 81 days Validation
    if (this.employeeMaster.gender == "Female" && this.leaveType =="Maternity Leave") {
      this.CalculateNumDaysFor_Maternityleave();
      if (this.DaysCheck_MaternityLeave < 81) {
        this.snackBarMessageService.openWarnMsg("You are not eligible for Maternity Leave,should be 81 or more than days in company");
        return;
      }

    }

    /// end  region checking for maternity leave 81 days Validation


    if (sessionStorage.getItem("validateinspectnoofdays") !=null && sessionStorage.getItem("validateinspectnoofdays") != this.daysofleave.toString()) {
      this.snackBarMessageService.openWarnMsg("Days of leave are not matched with selected dates");
     // sessionStorage.removeItem("validateinspectnoofdays");
      return;
    }


    if (this.applyLeaveForm.invalid) {
      this.applyLeaveForm.markAsTouched();
      this.snackBarMessageService.openWarnMsg("Please fill in all required fields");
      return;
    }
    if (this.LeaveTypeId == 0 || this.LeaveTypeId == undefined || this.daysofleave == 0 || this.daysofleave == undefined || applyLeaveForm.value.startDate == 0 || applyLeaveForm.value.startDate == undefined || applyLeaveForm.value.endDate == 0 || applyLeaveForm.value.endDate == undefined) {
      this.applyLeaveForm.markAsTouched();
      this.snackBarMessageService.openWarnMsg("Please fill in all required fields");
      return;
    }
    if (this.CheckIfLeaveAppliedAlready()) {
      return;
    }

    //if (this.checkholidayeligibility())
    var date = new Date();
    let LeaveObj: LeaveTransaction = {
      leaveBalanceId: this.leaveBalanceId,
      startDate: this.editpageflag == false ? new Date(Date.UTC(new Date(applyLeaveForm.value.startDate).getFullYear(), new Date(applyLeaveForm.value.startDate).getMonth(), new Date(applyLeaveForm.value.startDate).getDate())) : new Date(Date.UTC(new Date(applyLeaveForm.value.startDate).getFullYear(), new Date(applyLeaveForm.value.startDate).getMonth(), new Date(applyLeaveForm.value.startDate).getDate())),
      startDateYear: 0,
      endDate: this.editpageflag == false ? new Date(Date.UTC(new Date(applyLeaveForm.value.endDate).getFullYear(), new Date(applyLeaveForm.value.endDate).getMonth(), new Date(applyLeaveForm.value.endDate).getDate())) : new Date(Date.UTC(new Date(applyLeaveForm.value.endDate).getFullYear(), new Date(applyLeaveForm.value.endDate).getMonth(), new Date(applyLeaveForm.value.endDate).getDate())),
      startSession: this.startSession,
      endSession: this.endSession,
      noOfDays: this.daysofleave,
      status: this.EmpLeaveStatus,
      contactNumber: applyLeaveForm.value.contactNumber,
      address: applyLeaveForm.value.address,
      employeeRemarks: applyLeaveForm.value.employeeRemarks,
      approvalRemarks: this.FormAction == "Add" ? '' : this.approvalRemarks,
      ccuiDs: this.getccNameslst(this.FormAction),
      createdOn: date,
      createdBy: this.UID,
      modifiedOn: date,
      modifiedBy: this.UID,
      managerUID: this.managerUID,
      uid: this.UID,
      id: this.leaveid ? this.leaveid : 0,
      isLOP: this.leaveType === LeaveType.LOP ? true : false,
      allowMultiple: (this.leaveType === LeaveType.LOP || this.leaveType === LeaveType.PrevilegeLeave || this.leaveType === LeaveType.CasualLeave) ? true : false,
      requestType: this.FormAction == "Add" ? '' : this.requestType,
      requestSource: "Web",
      approvalSource: "",
      statusValue: this.FormAction == "Add" ? '' : this.statusValue,
      requestLeaveTransactionId: this.leaveid ? this.leaveid : 0,
      leaveYear: applyLeaveForm.value.startDate ? new Date(applyLeaveForm.value.startDate).getFullYear() : 0,
      entityshortname: "IN",
      compOffRequestMasterId: (this.compOffRequestMasterId == '' || this.compOffRequestMasterId == null) ? 0 : this.compOffRequestMasterId,
      compOffDate: this.selectedDateOfWork != null ? new Date(Date.UTC(new Date(this.selectedDateOfWork).getFullYear(), new Date(this.selectedDateOfWork).getMonth(), new Date(this.selectedDateOfWork).getDate())) :null

    };
    if (this.FormAction == "Add") {
      if ((this.leaveType == LeaveType.PrevilegeLeave || this.leaveType == LeaveType.CasualLeave) && LeaveObj.startDate != LeaveObj.endDate) {
        let fromDate = this.FromDate;
        let toDate = this.ToDate;
         /*this.isLoadingResults = true;*/
        this._leaveService.checkholidayeligibilityonLeaveApply(fromDate, toDate, this.UID, this.minDate.getFullYear()).subscribe(result => {
          this.isLoadingResults = false;
          if (result.authenticated == true && result.datalist[0].Message == 'Eligible') {
            this.noofholidayeligible = result.datalist.length;
            this.eligibilityHoliday = result.datalist;
            this.isLoadingResults = false;
            if (confirm("You are eligible for optional leave between leave days")) {
              if (confirm("Are you sure you want to submit?")) {
                LeaveObj.noOfDays = LeaveObj.noOfDays - this.noofholidayeligible;
                LeaveObj.isohapplicable = true;
                this.Objt = LeaveObj;
                if (this.FormAction == "Add") {
                  if (this.resignationdate != null) {
                    let resigneddate = new Date(this.resignationdate);
                    if (resigneddate <= applyLeaveForm.value.endDate) {
                      if (confirm("Your Relieving Date will be Extended by " + this.daysofleave + " days.")) {
                        this.isLoadingResults = true;
                        //console.log(JSON.stringify(LeaveObj));
                        this._leaveService.AddLeaveTransaction(LeaveObj).subscribe(result => {
                          this.isLoadingResults = false;
                          if (result.authenticated) {
                            // this.EmployeeLeaveList = result.getLeaveTransactionDetails;
                            this.dataSource.data = result.getLeaveTransactionDetails;

                            this.InsertEmailFunc(EmailActionType.LeaveSubmitted, LeaveObj);//call before resetting form

                            this.InsertEmailFunc('AutoOHApplication', LeaveObj);

                            this.snackBarMessageService.openSucessMsg("Leave applied successfully");
                            this.applyLeaveForm.reset();
                            this.ResetApplyLeave();
                            //this.form
                            this.ngOnInit();
                          }
                          else {
                            this.snackBarMessageService.openWarnMsg(result.message);
                          }
                        }, error => console.log(error));
                      }
                    }
                    else {
                      this.isLoadingResults = true;
                     //console.log(JSON.stringify(LeaveObj));
                      this._leaveService.AddLeaveTransaction(LeaveObj).subscribe(result => {
                        this.isLoadingResults = false;
                        if (result.authenticated) {
                          // this.EmployeeLeaveList = result.getLeaveTransactionDetails;
                          this.dataSource.data = result.getLeaveTransactionDetails;
                          this.InsertEmailFunc(EmailActionType.LeaveSubmitted, LeaveObj);//call before resetting form

                          this.snackBarMessageService.openSucessMsg("Leave applied successfully");
                          this.applyLeaveForm.reset();
                          this.ResetApplyLeave();
                          this.ngOnInit();
                        }
                        else {
                          this.snackBarMessageService.openWarnMsg(result.message);
                        }
                      }, error => console.log(error));
                    }
                  }
                  else {
                    this.isLoadingResults = true;
                    //console.log(JSON.stringify(LeaveObj));
                    this._leaveService.AddLeaveTransaction(LeaveObj).subscribe(result => {
                      this.isLoadingResults = false;
                      if (result.authenticated) {
                        // this.EmployeeLeaveList = result.getLeaveTransactionDetails;
                        this.dataSource.data = result.getLeaveTransactionDetails;
                        this.InsertEmailFunc(EmailActionType.LeaveSubmitted, LeaveObj);//call before resetting form

                        this.snackBarMessageService.openSucessMsg("Leave applied successfully");
                        this.applyLeaveForm.reset();
                        this.ResetApplyLeave();
                        this.ngOnInit();
                      }
                      else {
                        this.snackBarMessageService.openWarnMsg(result.message);
                      }
                    }, error => console.log(error));
                  }

                }
                //this.applyLeaveForm.reset();
              }
            }
          }
          else {
            this.isLoadingResults = false;
            if (confirm("Are you sure you want to submit?")) {
              this.Objt = LeaveObj;
              if (this.FormAction == "Add") {
                if (this.resignationdate != null) {
                  let resigneddate = new Date(this.resignationdate);
                  if (resigneddate <= applyLeaveForm.value.endDate) {
                    if (confirm("Your Relieving Date will be Extended by " + this.daysofleave + " days.")) {
                      this.isLoadingResults = true;
                      //console.log(JSON.stringify(LeaveObj));
                      this._leaveService.AddLeaveTransaction(LeaveObj).subscribe(result => {
                        this.isLoadingResults = false;
                        if (result.authenticated) {
                          // this.EmployeeLeaveList = result.getLeaveTransactionDetails;
                          this.dataSource.data = result.getLeaveTransactionDetails;
                          this.InsertEmailFunc(EmailActionType.LeaveSubmitted, LeaveObj);//call before resetting form

                          this.snackBarMessageService.openSucessMsg("Leave applied successfully");
                          this.ResetApplyLeave();
                          this.ngOnInit();
                        }
                        else {
                          this.snackBarMessageService.openWarnMsg(result.message);
                        }
                      }, error => console.log(error));
                    }
                  }
                  else {
                    this.isLoadingResults = true;
                    //console.log(JSON.stringify(LeaveObj));
                    this._leaveService.AddLeaveTransaction(LeaveObj).subscribe(result => {
                      this.isLoadingResults = false;
                      if (result.authenticated) {
                        // this.EmployeeLeaveList = result.getLeaveTransactionDetails;
                        this.dataSource.data = result.getLeaveTransactionDetails;
                        this.InsertEmailFunc(EmailActionType.LeaveSubmitted, LeaveObj);//call before resetting form

                        this.snackBarMessageService.openSucessMsg("Leave applied successfully");
                        this.ResetApplyLeave();
                        this.ngOnInit();
                      }
                      else {
                        this.snackBarMessageService.openWarnMsg(result.message);
                      }
                    }, error => console.log(error));
                  }
                }
                else {
                  this.isLoadingResults = true;
                  //console.log(JSON.stringify(LeaveObj));
                  this._leaveService.AddLeaveTransaction(LeaveObj).subscribe(result => {
                    this.isLoadingResults = false;
                    if (result.authenticated) {
                      // this.EmployeeLeaveList = result.getLeaveTransactionDetails;
                      this.dataSource.data = result.getLeaveTransactionDetails;
                      this.InsertEmailFunc(EmailActionType.LeaveSubmitted, LeaveObj);//call before resetting form

                      this.snackBarMessageService.openSucessMsg("Leave applied successfully");
                      this.ResetApplyLeave();
                      this.ngOnInit();
                    }
                    else {
                      this.snackBarMessageService.openWarnMsg(result.message);
                    }
                  }, error => console.log(error));
                }

              }
            }
          }

        }, error => console.log(error));


      }
      else {
        if (confirm("Are you sure you want to submit?")) {
          this.Objt = LeaveObj;
          if (this.FormAction == "Add") {
            if (this.resignationdate != null) {
              let resigneddate = new Date(this.resignationdate);
              if (resigneddate <= applyLeaveForm.value.endDate) {
                if (confirm("Your Relieving Date will be Extended by " + this.daysofleave + " days.")) {
                  this.isLoadingResults = true;
                  //console.log(JSON.stringify(LeaveObj));
                  this._leaveService.AddLeaveTransaction(LeaveObj).subscribe(result => {
                    this.isLoadingResults = false;
                    if (result.authenticated) {
                      // this.EmployeeLeaveList = result.getLeaveTransactionDetails;
                      this.dataSource.data = result.getLeaveTransactionDetails;
                      this.InsertEmailFunc(EmailActionType.LeaveSubmitted, LeaveObj);//call before resetting form

                      this.snackBarMessageService.openSucessMsg("Leave applied successfully");
                      this.ResetApplyLeave();
                      this.ngOnInit();
                    }
                    else {
                      this.snackBarMessageService.openWarnMsg(result.message);
                    }
                  }, error => console.log(error));
                }
              }
              else {
                this.isLoadingResults = true;
                //console.log(JSON.stringify(LeaveObj));
                this._leaveService.AddLeaveTransaction(LeaveObj).subscribe(result => {
                  this.isLoadingResults = false;
                  if (result.authenticated) {
                    // this.EmployeeLeaveList = result.getLeaveTransactionDetails;
                    this.dataSource.data = result.getLeaveTransactionDetails;
                    this.InsertEmailFunc(EmailActionType.LeaveSubmitted, LeaveObj);//call before resetting form

                    this.snackBarMessageService.openSucessMsg("Leave applied successfully");
                    this.ResetApplyLeave();
                    this.ngOnInit();
                  }
                  else {
                    this.snackBarMessageService.openWarnMsg(result.message);
                  }
                }, error => console.log(error));
              }
            }
            else {
              this.isLoadingResults = true;
              //console.log(JSON.stringify(LeaveObj));
              this._leaveService.AddLeaveTransaction(LeaveObj).subscribe(result => {
                this.isLoadingResults = false;
                if (result.authenticated) {
                  // this.EmployeeLeaveList = result.getLeaveTransactionDetails;
                  this.dataSource.data = result.getLeaveTransactionDetails;
                  this.InsertEmailFunc(EmailActionType.LeaveSubmitted, LeaveObj);//call before resetting form

                  this.snackBarMessageService.openSucessMsg("Leave applied successfully");
                  this.ResetApplyLeave();
                  this.ngOnInit();
                }
                else {
                  this.snackBarMessageService.openWarnMsg(result.message);
                }
              }, error => console.log(error));
            }

          }
        }
      }
    }


    else if(confirm("Are you sure you want to cancel?")) {
      this.isLoadingResults = true;
      LeaveObj.startDate = this.cancelstartDate;
      LeaveObj.endDate = this.cancelendDate;
      LeaveObj.startSession = this.startSession;
      LeaveObj.endSession = this.endSession;
      LeaveObj.employeeRemarks = this.employeeRemarks;
      LeaveObj.noOfDays = this.canceldaysofleave;
      LeaveObj.address = this.canceladdress;
      LeaveObj.contactNumber = this.EmployeeResult.mobileNo;
      this._leaveService.UpdateLeaveTransaction(LeaveObj).subscribe(result => {
        if (result.message == "Leave Can be Cancelled Only in CurrentYear!") {
          this.isLoadingResults = false;
          this.snackBarMessageService.openWarnMsg(result.message);
        }
        else {
          if (result.authenticated) {
            this.InsertEmailFunc(EmailActionType.LeaveCancelled, LeaveObj);//call before resetting form
            this.isLoadingResults = false;
            // this.EmployeeLeaveList = result.getLeaveTransactionDetails;
            this.dataSource.data = result.getLeaveTransactionDetails;
            this.snackBarMessageService.openSucessMsg("Leave cancelled successfully");
            this.ResetApplyLeave();
            this.ngOnInit();
          }
        }
        }, error => console.log(error));
  }
    //this.applyLeaveForm.reset();
   
  }

  checkholidayeligibility() {
    let fromDate = this.FromDate;
    let toDate = this.ToDate;
    if (fromDate == toDate) {
      return false;
    }
    if (this.leaveType != LeaveType.PrevilegeLeave && this.leaveType != LeaveType.CasualLeave) {
      return false;
    }
    this._leaveService.checkholidayeligibilityonLeaveApply(fromDate, toDate, this.UID, this.minDate.getFullYear()).subscribe(result => {
      if (result.authenticated == true) {
        if (result.datalist[0].Message == 'Eligible') {
          this.noofholidayeligible = result.datalist.length;
          this.eligibilityHoliday = result.datalist;
          return true;
        }
        else {
          return false;
        }
      }
      else {
        return false;
      }

    }, error => {
      this.isLoadingResults = false;
      console.log(error);
    });
    return false;
  }
  InsertEmailFunc(ActionType: string, LeaveObj: LeaveTransaction) {
    let moduleMasterId = parseInt(localStorage.getItem("moduleMasterId"));
    //let moduleMasterId = 2;
    let insertEmailDetail: EmailDetails = {
      ModuleMasterId: moduleMasterId,
      TenantMasterId: parseInt(localStorage.getItem("tenantMasterId")),
      FromEMailId: this.employeeMaster.officeEmailId,
      ToEmailId: this.employeeMaster.managerEmailId,
      CcEmailId: this.getEmailCCToList(),
      BccEmailId: '',
      Subject: ActionType,
      MailDate: new Date(),
      MailBody: '',
      Attachment: '',
      AttachmentBytes: '',
      MailApprovalLink: true,
      MailTriggerRequired: true,
      MailStatus: false,
      MailDeliveryDate: new Date(),
      CreatedBy: this.UID,
      CreatedDate: new Date(),
      StartDate: ActionType == 'AutoOHApplication' ? this.eligibilityHoliday[0].HolidayDate : LeaveObj.startDate,
      EndDate: LeaveObj.endDate,
      Remarks: LeaveObj.employeeRemarks,
      ContactNo: LeaveObj.contactNumber,
      Type: ActionType == 'AutoOHApplication' ? this.eligibilityHoliday[0].HolidayName : this.leaveType,
      NoOfDays: LeaveObj.noOfDays,
      Address: LeaveObj.address,
      EmployeeNo: this.employeeMaster.employeeNo,
      requestType: '',
      enityShortName: 'IN'
    };
    this._leaveService.getInsertEmail(insertEmailDetail, ActionType).subscribe(result => {

    }, error => console.log(error));
  }


  GetResignationMasterDataByUID(employeeUID: number) {
    if (employeeUID) {
      this._employeeService.getResignationMasterByEmployeeUId(employeeUID).subscribe(
        result => {
          if (result.authenticated) {
            this.initiateResiginitionModelObj = result.data;
            this.resignationdate = this.initiateResiginitionModelObj.resignationDate;
          }
          // this.getresignReasonListMasters(localStorage.getItem("tenantMasterId"));
        });
    }
  }

  getEmailCCToList(): string {
    let empEmail: string = '';
    for (var i = 0; i < this.selectedEmployee.length; i++) {
      if (this.selectedEmployee[i].employeeNo != 0) {
        empEmail += this.selectedEmployee[i].officeEmailId + ';';
      }
    }
    empEmail += this.employeeMaster.officeEmailId;
    return empEmail;
  }

  //Reset Apply Leave Form
  ResetApplyLeave_button() {
    // this.ngOnInit();
    this.approvedCompOffList = [];
    this.compOffRequestMasterId = 0;
    this.isCompOff = false;
    this.FormAction = 'Add';
    this.editpageflag = false;
    this.ButtonText = "Submit";
    this.iconTxt = "fa-file-export";
    this.EmpLeaveStatus = LeaveStatus.Applied;
    this.LeaveTypeId = 0;
    this.startDate = null;
    this.endDate = null;
    this.sessionId = 0;
    this.DdlValue = '0';
    this.daysofleave = undefined;
    this.leaveccto = null;
    this.employeeRemarks = "";
    this.leaveBalance = null;
    this.employeeRemarks = null;
    this.address = null;
    this.leaveid = 0;
    this.FromDate = null;
    this.ToDate = null;
    this.EmployeeResult.mobileNo = this.employeeMaster.mobileNo;
    //this.applyLeaveForm.reset();
    //this.getLeaveDataFromMultipleResources();
    this.selectedEmployee = [];
    this.router.navigate(['leave']);
  }




  ResetApplyLeave() {
    this.ngOnInit();
    this.approvedCompOffList = [];
    this.FormAction = 'Add';
    this.editpageflag = false;
    this.ButtonText = "Submit";
    this.iconTxt = "fa-file-export";
    this.EmpLeaveStatus = LeaveStatus.Applied;
    this.LeaveTypeId = 0;
    this.startDate = null;
    this.endDate = null;
    this.sessionId = 0;
    this.daysofleave = undefined;
    this.leaveccto = null;
    this.employeeRemarks = "";
    this.leaveBalance = null;
    this.employeeRemarks = null;
    this.address = null;
    this.leaveid = 0;
    this.FromDate = null;
    this.ToDate = null;
    this.applyLeaveForm.get('noOfDays')?.clearValidators();
    this.applyLeaveForm.get('startDate')?.clearValidators();
    this.applyLeaveForm.get('endDate')?.clearValidators();
    this.applyLeaveForm.get('employeeRemarks')?.clearValidators();
   // this.applyLeaveForm.reset();
    //this.getLeaveDataFromMultipleResources();
    this.selectedEmployee = [];
    this.router.navigate(['leave']);

  }


  getLeaveDataFromMultipleResources() {
    this.isLoadingResults = true;

    this._leaveService.getLeaveDataFromMultipleResources(this.UID).subscribe(responseList => {
      this.LeaveTypeList = responseList[0] ? responseList[0] : [];

      if (this.employeeMaster.gender != "Female") {
        this.LeaveTypeList = this.LeaveTypeList.filter(x => x.leaveConfiguraionId != 5 && x.leaveConfiguraionId != 2)

      }


      if (this.employeeMaster) {
        this.userName = this.employeeMaster.fullName;
        this.managerName = this.employeeMaster.managerName;
        this.managerUID = this.employeeMaster.managerUID;
        this.employeeMaster = this.employeeMaster;
        this.contactNumber = this.employeeMaster ? this.employeeMaster.mobileNo : '';
        this.GetHolidayListbyPhysicalLocation(this.employeeMaster.tenantMasterId, this.employeeMaster.physicalLocationId);
      }

      this.dataSource.data = responseList[1] ? responseList[1] : [];
      this.isLoadingResults = false;
    });
  }

  //Validation Check For Required Employee Remarks
  OnRemarksNull() {
    this.applyLeaveForm.get('employeeRemarks').setValidators([Validators.required]);
    this.applyLeaveForm.get('employeeRemarks').updateValueAndValidity();
  }
  compOffRequestMasterId: any = 0;
  //Edit Leave 
  EditLeave(e: LeaveTransactionList) {
    let currentYear = new Date().getFullYear();
    let cancelledYear =new Date(e.leaveTransactionList.startDate).getFullYear();
    if (currentYear != cancelledYear) {
      this.snackBarMessageService.openWarnMsg("Leave Can be Cancelled Only in CurrentYear!");
      return;
    }
    let LeaveTransactionData: LeaveTransaction = e.leaveTransactionList;
    this.applyLeaveForm.get('approvedCompOffDates').setValue(this.datePipe.transform(
      e.compOffDate,
      'MM/dd/yyyy'
    ));
    this.disableonCancel = true;
    this.disableSession = true;
    this.IsCancelLeaveRequest = true;
    this.startSession = LeaveTransactionData.startSession;
    this.endSession = LeaveTransactionData.endSession;
    this.FormAction = 'Update';
    this.ButtonText = "Cancel Leave";
    this.iconTxt = "fa-xmark";
    this.editpageflag = true;
    if (LeaveTransactionData.status == LeaveStatus.Applied)
      this.EmpLeaveStatus = LeaveStatus.CancelledBeforeApproval;
    else if (LeaveTransactionData.status == LeaveStatus.Approved)
      this.EmpLeaveStatus = LeaveStatus.CancelledAfterApproval;

    this.leaveid = LeaveTransactionData.id;
    this.LeaveTypeId = this.LeaveTypeList.filter(option => option.leaveBalanceId == LeaveTransactionData.leaveBalanceId)[0].leaveConfiguraionId;
    this.LeaveTypeChangeEvent(this.LeaveTypeId);

    this.startDate = LeaveTransactionData.startDate;
    this.endDate = LeaveTransactionData.endDate;

    this.applyLeaveForm.value.startDate = new Date(LeaveTransactionData.startDate).toDateString();
    this.applyLeaveForm.value.endDate = new Date(LeaveTransactionData.endDate).toDateString();
    this.daysofleave = LeaveTransactionData.noOfDays;
    sessionStorage.setItem("validateinspectnoofdays", LeaveTransactionData.noOfDays.toString());
    this.canceldaysofleave = LeaveTransactionData.noOfDays;
    this.cancelemployeeRemarks = LeaveTransactionData.employeeRemarks;
    this.canceladdress = LeaveTransactionData.address;
    this.cancelstartDate = LeaveTransactionData.startDate;
    this.cancelendDate = LeaveTransactionData.endDate;
    this.cancelcontactNumber = LeaveTransactionData.contactNumber;

    this.employeeRemarks = LeaveTransactionData.employeeRemarks;
    this.approvalRemarks = '';//LeaveTransactionData.approvalRemarks;
    this.OnRemarksNull();
    this.address = LeaveTransactionData.address;
    this.contactNumber = LeaveTransactionData.contactNumber;
    //this.selected = [];//empty list before binding
    // this.selected = this.getccUIDlstfromDb(LeaveTransactionData.ccuiDs);
    this.leaveccto = LeaveTransactionData.ccuiDs;
    this.requestType = LeaveTransactionData.requestType;
    this.statusValue = "Cancelled";
    this.compOffRequestMasterId = LeaveTransactionData.compOffRequestMasterId;
    this.selectedDateOfWork = this.applyLeaveForm.get('approvedCompOffDates').value;
    this.hidesession = true;
    let pos = window.pageYOffset;
    //const element = document.getElementById('scrollId');
    //element.scrollTop=0;
    window.scroll(0, pos - 800);
  }

  //Contact Number Validation
  keyPress(event: any) {
    const pattern = /[0-9\+\-\ ]/;
    let inputChar = String.fromCharCode(event.charCode);
    if (event.keyCode != 8 && !pattern.test(inputChar)) {
      event.preventDefault();
    }
  }


  GetHolidayList(tenantMasterId: number, unitLocationId: number) {
    this.isLoadingResults = true;
    this._leaveService.getAllHolidays(tenantMasterId, unitLocationId).subscribe(result => {
      if (result != null)
        this.HolidayList = result;
      this.HLList = result;
      this.isLoadingResults = false;
    }, error => {
      this.isLoadingResults = false;
      console.log(error);
    });
  }


  restrictToNumbers(event: KeyboardEvent) {
    // Allow only digits (keycodes for digits are 48-57)
    const keyCode = event.keyCode || event.which;
    if (!(keyCode >= 48 && keyCode <= 57)) {
      event.preventDefault();
    }
  }

  onKeyPressDate(event: KeyboardEvent) {
    const allowedChars = /[0-9\-\/]/;  // Only allow digits ,hyphen and slash  
    const char = String.fromCharCode(event.charCode);
    if (!allowedChars.test(char)) {
      event.preventDefault(); // Prevent non-numeric and non-hyphen characters
    }
  }


  onEnter(event: KeyboardEvent) {

    if (event.key === 'Enter') {
      event.preventDefault();  // Prevent the Enter key from submitting the form
    }
  }
  compOffPlaceHolder:any='Select'
  GetApprovedLeaveCompOffDetails() {
    this._leaveService.getApprovedLeaveCompOffDetails(this.UID).subscribe(result => {
      if (result.authenticated) {
        //console.log(result);
        this.approvedCompOffList = result.data;
        if (this.approvedCompOffList.length == 0) {
          this.compOffPlaceHolder = 'No Comp-Off available';
          this.compOffRequestMasterId = '';
        }
        else {
          this.compOffPlaceHolder = 'Select';
        }
        this.isLoadingResults = false;
      }
    }, error => {
      this.isLoadingResults = false;
      console.log(error);
    });
  }

}
