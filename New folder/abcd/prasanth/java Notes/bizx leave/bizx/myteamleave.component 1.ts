import { Component, OnInit, ViewChild } from '@angular/core';
import { routerTransition } from '../router.animations';
import { LeaveDashboard, UpdateLeaveStatusModel, InsertOHStatusModel } from '../models/leaveModel';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort, Sort } from '@angular/material/sort';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { LeaveService } from '../services/leaveService.service';
import { EmailActionType, LeaveApplication, LeaveStatus, LeaveStatusMessage } from '../models/constantsMessagesModel';
import { EmployeeService } from '../services/employeeService.service';
import { AlertService } from '../services/alertService.service';
import { Router } from '@angular/router';
import { UtilityService } from '../services/utilityService.service';
import { MatPaginator } from '@angular/material/paginator';
import { EmployeeMaster } from '../models/employeeMaster';
import { EmailDetails } from '../models/emailModel';
import { SnackBarMessageService } from '../services/snack-bar-message.service';

@Component({
  selector: 'app-myteamleave',
  templateUrl: './myteamleave.component.html',
  styleUrls: ['./myteamleave.component.css'],
  animations: [routerTransition()],
  providers: [LeaveService, AlertService, EmployeeService, UtilityService, SnackBarMessageService]
})

export class MyTeamLeaveComponent implements OnInit {
  displayedColumns: string[] = ['employeeNo', 'fullName', 'createdOn', 'leaveName', 'startDate', 'endDate', 'noOfDays', 'statusValue', 'requestType', 'contactNumber', 'employeeRemarks', 'approvalRemarks', 'action'];
  dataSource = new MatTableDataSource<LeaveDashboard>();
  public isLoadingResults: boolean;
  loadAllLeaveData: LeaveDashboard[];
  ManagerUID: string;
  leaveTypes: LeaveDashboard[];
  IsReadyOnlyRemark: boolean;
  public EmplyeeList: EmployeeMaster = null;
  noResults: any; leaveStatusTypeId: any = LeaveStatus.Applied;
  LeaveAppConstant: LeaveApplication = new LeaveApplication();
  public pageSize: number = 100;
  employeeEmailId: string = '';
  managerEmailId: string = '';
  public Type: number = 1;
  public filterValue: string = '';
  UID: number;
  public entityShortName: string = '';
  public pageNumber: number = 1;
  maxLength = 20;
  showApproverRemarks = false;
  showReason = false;
  Leavestatustypevalue: string = '';

  @ViewChild(MatSort) sort: MatSort;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  
  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }
  constructor(private _liveAnnouncer: LiveAnnouncer, private _leaveService: LeaveService, private _alert: AlertService, private _router: Router, private _employeeService: EmployeeService,
    private _utilityService: UtilityService,
    private snackBarMessageService: SnackBarMessageService) {
    this.ManagerUID = localStorage.getItem("UID");
    this.UID = parseInt(localStorage.getItem("UID"));
    this.pageNumber = 1;
    this.pageSize = 100;
  }
  // this.ManagerUID = localStorage.getItem("encryptedUID");

  ngOnInit() {
    
    this.isLoadingResults = true;
    this.GetEmployeeLeaveDashboard(this.ManagerUID);
  }
  FilteredDataBySelectedDropdownValue() {
    
    //this.filterValue = this.statustypevalue;
    this.Type = 3;
    this._leaveService.getEmployeeLeaveDashboard(this.ManagerUID, this.pageSize, this.pageNumber, this.Type, this.Leavestatustypevalue).subscribe(resp => {
      if (resp) {
        this.isLoadingResults = false;
        this.noResults = false;
        this.dataSource.data = resp;
        this.loadAllLeaveData = resp;
        this.leaveTypes = this.getDistinct(resp);
      }
      else {
        this.noResults = true;
        this.dataSource.data = [];
      }
    }, error => {
      this.isLoadingResults = false;
      console.log(error);
    });
    
  }

  GetEmployeeLeaveDashboard(ManagerUID: string) {
   // this.isLoadingResults = true
    this._leaveService.getEmployeeLeaveDashboard(ManagerUID, this.pageSize, this.pageNumber, this.Type, this.filterValue).subscribe(resp => {
      if (resp) {
        this.isLoadingResults = false;
        this.noResults = false;
        this.dataSource.data = resp;
        this.loadAllLeaveData = resp;
        this.leaveTypes = this.getDistinct(resp);
      }
      else {
        this.noResults = true;
        this.dataSource.data = [];
      }
    }, error => {
      this.isLoadingResults = false;
      console.log(error);
    });
  }

  getDistinct(list: LeaveDashboard[]) {
    var uniqueNames = [];
    let addlist: LeaveDashboard[] = [];

    for (var i = 0; i < list.length; i++) {
      if (uniqueNames.indexOf(list[i].uid) === -1) {
        uniqueNames.push(list[i].uid);
        addlist.push(list[i]);
      }
    }

    return addlist;
  }

  nextPage() {
    this.pageNumber = this.pageNumber + 1;
    this.GetEmployeeLeaveDashboard(this.ManagerUID);

  }
  previousPage() {
    this.pageNumber = this.pageNumber - 1;
    this.GetEmployeeLeaveDashboard(this.ManagerUID); 
  }

  changePageData(pageSize: string) {
    this.pageSize = parseInt(pageSize);
    this.GetEmployeeLeaveDashboard(this.ManagerUID);

  }


  

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim();
    filterValue = filterValue.toLowerCase();
    //console.log(filterValue)
    if (filterValue.length >= 3) {
      this.filterValue = filterValue;
      this.Type = 2;

      this._leaveService.getEmployeeLeaveDashboard(this.ManagerUID, this.pageSize, this.pageNumber, this.Type, this.filterValue).subscribe(resp => {
        if (resp) {
          this.isLoadingResults = false;
          this.noResults = false;
          this.dataSource.data = resp;
          this.loadAllLeaveData = resp;
          this.leaveTypes = this.getDistinct(resp);
        }
        else {
          this.noResults = true;
          this.dataSource.data = [];
        }
      });
    }
    else if (filterValue.length ==0) {
      this.Type = 1;

      this.GetEmployeeLeaveDashboard(this.ManagerUID);
    }
  }

  loadEmployeeLeaveDetails(filterValue: number) {
    if (filterValue > 0) {
      this.dataSource.data = this.loadAllLeaveData.filter(x => x.uid === filterValue);
    }
    else {
      this.dataSource.data = this.loadAllLeaveData;
    }
  }
  UpdateLeaveStatus(model: LeaveDashboard, type: string) {
    if (confirm("Do you really want to " + type + "?")) {
      this.isLoadingResults = true;
      let status = 0, ActionType: string = null;
      if (model.requestType == "OH Application" || model.requestType == "OH Cancel Application") {
        if (type === "Approve") {
          if (model.requestType == "OH Cancel Application") {
            ActionType = EmailActionType.OHCancelApproved;
          }
          if (model.requestType == "OH Application") {
            ActionType = EmailActionType.OHApproved;
          }
        }
        else if (type === "Reject") {
          if (model.requestType == "OH Cancel Application") {
            ActionType = EmailActionType.OHCancelRejected;
          }
          if (model.requestType == "OH Application") {
            ActionType = EmailActionType.OHRejected;
          }
        }
        let Ohleave: InsertOHStatusModel = {
          optionalHolidayDetailsId: model.leaveTransactionId,
          employeeUId: model.uid,
          approvedBy: this.UID,
          approvedOn: null,
          status: type === "Approve" ? 2 : -1,
          approvalRemarks: model.approvalRemarks,
          approvalSource: "Web",
          requestType: model.requestType,
          holidayMasterId: model.leaveBalanceId
        };

        this._leaveService.UpdateOHStatusByManager(Ohleave).subscribe(result => {
          if (result.authenticated) {
            if (type === "Approve" && model.requestType == "OH Application")
              this.snackBarMessageService.openSucessMsg("Optional holiday approved successfully");
            else if (type === "Approve" && model.requestType == "OH Cancel Application")
              this.snackBarMessageService.openSucessMsg("Optional holiday cancelled successfully");
            else if (type === "Reject")
              this.snackBarMessageService.openSucessMsg("Optional holiday rejected successfully");
            this.isLoadingResults = false;

            this.InsertEmailFunc(ActionType, this.UID, model.uid, model);
            this.ngOnInit();
            /*this._router.navigate(['/home']);*/
          }

        }, error => {
          this.isLoadingResults = false;
          console.log(error);
        });
        this.isLoadingResults = false;
      }

      else {
        if (type === "Approve") {
          if (model.status === 1 && model.requestType == "Cancel Application") {
            status = LeaveStatus.CancelledBeforeApproval;
          }
          if (model.status === 1 && model.requestType == "Leave Application") {
            status = LeaveStatus.Approved;
          }

          //if (model.status === 1 && model.requestType == LeaveApplication.CancelApplication) {//3
          //    status = LeaveStatus.ApproveCancelledLeaveByManager;
          //}
          ActionType = EmailActionType.LeaveApproved;
        } else if (type === "Reject") {
          if (model.status === 1) {
            status = LeaveStatus.Rejected;
            ActionType = EmailActionType.LeaveRejected;
          }
        }
        this._employeeService.loadEmployeeDetailsById(model.uid).subscribe(result => {
          if (result) {
            this._utilityService.getEntityName(result.tenantMasterId).subscribe(resultEntity => {
              if (resultEntity.data) {
                this.entityShortName = resultEntity.data.entityShortName;
                let leave: UpdateLeaveStatusModel = {
                  leaveBalanceId: model.leaveBalanceId,
                  managerUID: model.managerUID,
                  uid: model.uid,
                  noOfDays: model.noOfDays,
                  status: status,
                  id: model.leaveTransactionId,
                  approvalRemarks: model.approvalRemarks,
                  approvalSource: "Web",
                  requestType: model.requestType,
                  statusValue: "",
                  requestLeaveTransactionId: model.requestLeaveTransactionId,
                  type: type,
                  startDate: model.startDate,
                  endDate: model.endDate,
                  entityShortName: this.entityShortName
                };
                //console.log(leave)
                this._leaveService.updateLeaveStatus(leave).subscribe(result => {
                  if (result.authenticated) {
                    this.ngOnInit();
                    this.loadEmployeeLeaveDetails(0);
                    if (type === "Approve" && model.requestType == "Leave Application")
                      this.snackBarMessageService.openSucessMsg("Leave approved successfully");
                    else if (type === "Approve" && model.requestType == "Cancel Application")
                      this.snackBarMessageService.openSucessMsg("Leave cancelled successfully");
                    else if (type === "Reject")
                      this.snackBarMessageService.openSucessMsg("Leave rejected successfully");
                    this.isLoadingResults = false;

                    this.InsertEmailFunc(ActionType, model.managerUID, model.uid, model);
                    this.ngOnInit();
                    //this._router.navigate(['/myteamleave']);
                  }

                }, error => {
                  this.isLoadingResults = true;
                  console.log(error);
                });
                this.isLoadingResults = false;
              }
            });
          }
        });
      }
    }
  }

  textAreaEmpty(model: LeaveDashboard, textValue: any) {
    if (textValue != '') {
      model.activebutton = true;
      //this.activebutton = true;
    }
    else {
      model.activebutton = false;
      //this.activebutton = false;
    }
  }

  toggleShowReason(element: any): void {
    element.showReason = !element.showReason;
  }

  toggleShowApproverRemarks(element:any): void {
    element.showApproverRemarks = !element.showApproverRemarks;
  }

  InsertEmailFunc(ActionType: string, managerUID: number, EmpUID: number, leave: LeaveDashboard) {
    if (leave != null) {
      this._employeeService.loadEmployeeDetailsById(leave.uid).subscribe(result => {
        if (result) {
          this.EmplyeeList = result;
          this.employeeEmailId = this.EmplyeeList.officeEmailId;
          this.managerEmailId = this.EmplyeeList.managerEmailId;
          let moduleMasterId = parseInt(localStorage.getItem("moduleMasterId"));
          let insertEmailDetail: EmailDetails = {
            ModuleMasterId: moduleMasterId,
            TenantMasterId: parseInt(localStorage.getItem("tenantMasterId")),
            FromEMailId: this.managerEmailId,
            ToEmailId: this.employeeEmailId,
            CcEmailId: this.managerEmailId,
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
            CreatedBy: EmpUID,
            CreatedDate: new Date(),
            StartDate: leave.startDate,
            EndDate: leave.endDate,
            Remarks: leave.approvalRemarks,
            ContactNo: leave.contactNumber.toString(),
            Type: leave.leaveName,
            NoOfDays: leave.noOfDays,
            Address: '',
            EmployeeNo: this.EmplyeeList.employeeNo,
            requestType: leave.requestType,
            enityShortName: 'IN'

          };
          this._leaveService.getInsertEmail(insertEmailDetail, ActionType).subscribe(result => {

          }, error => {
            this.isLoadingResults = false;
            console.log(error);
          });
        }
      }, error => {
        this.isLoadingResults = false;
        console.log(error);
      });
    }
  }

  getStatusMessage(status: number): string {

    let array: any = {
      0: LeaveStatusMessage.LeaveCancelled,
      1: LeaveStatusMessage.LeaveApplied,
      2: LeaveStatusMessage.LeaveApproved,
      4: LeaveStatusMessage.LeaveApprovedbycancelled,
      //5: LeaveStatusMessage.Leavecancelledbymanager,
      3: LeaveStatusMessage.LeaveCancelled
    };

    return array[status];
  }



  expExcel() {
    this._leaveService.getEmployeeLeaveDashboard(this.ManagerUID, 0, 0, 0, '').subscribe(resp => {
      (window as any).open(this._leaveService.exportToExcel(this.ManagerUID));

    });
  }


  announceSortChange(sortState: Sort) {
    if (sortState.direction) {
      this._liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this._liveAnnouncer.announce('Sorting cleared');
    }
  }
  onEnterKeyPress(event: any): void {
    var name = event.target['value'];
    if (event.key === 'Enter' && (name.trim().toLowerCase().length >= 3 || name.trim().toLowerCase().length ==0)) {
      //this.dataSource.filter = name.trim().toLowerCase();
      this.applyFilter(name);
    }
  }
}
