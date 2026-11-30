import { Component, Inject } from '@angular/core';
import { routerTransition } from '../router.animations';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { LeaveService } from '../services/leaveService.service';
import { PopupDetails } from '../models/leaveModel';
import { EmployeeService } from '../services/employeeService.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { EmployeeMaster } from '../models/employeeMaster';
import { SnackBarMessageService } from '../services/snack-bar-message.service';

@Component({
  selector: 'app-leave-balance',
  templateUrl: './leave-balance.component.html',
  styleUrls: ['./leave-balance.component.css'],
  animations: [routerTransition()],
  providers: [LeaveService, SnackBarMessageService]
})
export class LeaveBalanceComponent {
  public isLoadingResults: boolean;
  public LeaveBalanceSummary: any[] = [];
  public yearList: any = [];
  public date: Date = new Date();
  employeeUID: number;
  public Year: number;
  public UID: number;
  employee: string;
  filterType: number = 1;
  RoleTypeName: string;
  RoleName: string;
  arrayUID: string[] = [];
  employeeAccess: number;
  IsEmployee: boolean = false;
  employeeNumber: string;
  public filtered_EmployeeList: EmployeeMaster[] = [];
  public selectedEmployee: EmployeeMaster[] = [];
  public MainList: EmployeeMaster[];
  constructor(public dialog: MatDialog, private _leaveService: LeaveService,
    private _employeeService: EmployeeService,  private _snackBarMessageService: SnackBarMessageService) {
    this.UID = parseInt(localStorage.getItem("UID"));
     this.getYear();
  }

  ngOnInit() {
     this. getStaticMaster();
  }

  getYear() {
    this._leaveService.getStaticMasterData('LEAVETARGETDATE').subscribe(result => {
      //console.log('result',result);
      if (result != null) {
        var RoleName = result;
        //console.log(RoleName);
        if (RoleName != null)
          this.Year = RoleName.year ? parseInt(RoleName.year) : 0;
        else
          this.Year = new Date().getFullYear();

        this.getRecentYears();

        if (this.employeeUID > 0) {
          this.GetLeaveBalanceSummary(this.employeeUID, this.Year);
        }
        else
          this.GetLeaveBalanceSummary(this.UID, this.Year);

      }
      this.isLoadingResults = false;
    }, error => {
      this.isLoadingResults = false;
    });
  }

  getRecentYears() {
    this.yearList = [];
    let CurrentYear = this.date.getFullYear();
    let lastYear: number = CurrentYear - 1;
    while (lastYear <= CurrentYear) {
      this.yearList.push(lastYear);
      lastYear++;
    }
  }


  viewLeaveSummaryDetails(leaveBalanceIdValue: any) {
    let input: PopupDetails = new PopupDetails();
    input.leavebalanceId = leaveBalanceIdValue;
    input.employeeUID = this.employeeUID > 0 ? this.employeeUID : this.UID;
    input.leaveYear = this.Year;
    let dialogRef = this.dialog.open(ViewLeaveSummaryDetails, {
      minWidth: '55%',
      //minHeight: '65%',
      data: input
    });
    dialogRef.afterClosed().subscribe(result => {
      this.ngOnInit();
    });

  }

  viewLeaveGrantedDetails(leaveBalanceIdValue: any) {
    let input: PopupDetails = new PopupDetails();
    //let leaveBalanceIdValue: any = leaveValue[0].value;
    input.leavebalanceId = leaveBalanceIdValue;
    input.employeeUID = this.employeeUID > 0 ? this.employeeUID : this.UID;
    input.leaveYear = this.Year;
    //input.type = leaveType;
    let dialogRef = this.dialog.open(ViewLeaveGrantedDetails, {
      minWidth: '55%',
      //minHeight: '65%',
      data: input
    });

    dialogRef.afterClosed().subscribe(result => {
      this.ngOnInit();
      //this.LoadSubmitted();
    });

  }


  getLeaveBalanceSummaryByYear(year: number) {
    if (year != 0) {
      if (this.employeeUID > 0)
        this.GetLeaveBalanceSummary(this.employeeUID, year);
      else
        this.GetLeaveBalanceSummary(this.UID, year);
    }

  }

  GetLeaveBalanceSummary(UID: number, Year: number) {
    this.isLoadingResults = true;
    this._leaveService.getLeaveSummaryDetails(UID, Year).subscribe(result => {
      if (result.authenticated)
        this.LeaveBalanceSummary = result.datalist;
      else
        this.LeaveBalanceSummary = [];
      this.isLoadingResults = false;
    }, error => {
      this.isLoadingResults = false;
      console.log(error);
    });

  }


  filterCoreHREmployee(val: string, filterType: number): any {
    if (val !== "" && val.length >= 4 && filterType !== 0) {
      this._employeeService.getEmployeeMasterDetailsWithActiveOrTerminated(val, filterType).subscribe(result => {
        if (result.length > 0) {
          if (result[0].employeeNo == null) {
            this.employee = null;
            this.filtered_EmployeeList.length = 0;
            this._snackBarMessageService.openWarnMsg('No records found');//check if we can bring this up css
          } else {
            this.MainList = result;
            this.filtered_EmployeeList = this.MainList.filter(function (el: any) {
              return (el.fullName.toLowerCase().indexOf(val.toLowerCase()) > -1 || el.employeeNo.toString().toLowerCase().indexOf(val.toLowerCase()) > -1);
            }.bind(this));
          }
        }
      }, error => console.error(error));
    }
  }



  selectEmployee(item: EmployeeMaster) {
    var obj = this.selectedEmployee.find(function (obj) { return obj.uid == item.uid; });
    if (obj == undefined) {

      this.selectedEmployee = [];
      this.selectedEmployee.push(item);
      this.employeeUID = item.uid;
      if (this.employeeUID > 0) {
        this.GetLeaveBalanceSummary(this.employeeUID, this.Year);
      }
      else
        this.GetLeaveBalanceSummary(this.UID, this.Year);
      this.employee = item.fullName;
      this.employeeNumber = item.employeeNo;

    }
    else
      this._snackBarMessageService.openWarnMsg('User already exists');

    this.filtered_EmployeeList = [];
  }

  removeEmployee(item: EmployeeMaster) {
    this.selectedEmployee = [];
    this.employee = null;

  }

  getStaticMaster() {
    this.RoleTypeName = 'LEAVESUMMARYACCESS';
    this._leaveService.getStaticMaster(this.RoleTypeName).subscribe(result => {
      if (result != null) {
        var RoleName = result;
        this.RoleName = RoleName;
        this.arrayUID = this.RoleName.split(',');
        if (this.arrayUID.length > 0) {
          for (var i = 0; i < this.arrayUID.length; i++) {
            this.employeeAccess = parseInt(this.arrayUID[i]);
            if (this.UID == this.employeeAccess) {
              this.IsEmployee = true;
              break;
            }
            else
              this.IsEmployee = false;

          }
        }
      }
      this.isLoadingResults = false;
    }, error => {
      this.isLoadingResults = false;
    });
  }
}

@Component({
  templateUrl: 'viewleavegranted.details.html',
  animations: [routerTransition()],
  styleUrls: ['./leave-balance.component.css'],
})
export class ViewLeaveGrantedDetails {
  isLoadingResults: boolean = false;
  public LeaveGrantedDetails: any = [];
  public date: Date = new Date();
  public year: number = this.date.getFullYear();
  public leaveBalanceId: number;
  public UID: any;
  leavetype: string;
  constructor(public dialogRef: MatDialogRef<ViewLeaveGrantedDetails>,
    @Inject(MAT_DIALOG_DATA) public data: PopupDetails,
    public displayMessageBar: MatSnackBar,
    private _leaveService: LeaveService,
    public dialog: MatDialog) {
    //this.UID = parseInt(localStorage.getItem("UID"));
    if (data) {
      this.leaveBalanceId = data.leavebalanceId;
      this.UID = data.employeeUID;
      this.leavetype = data.type;
      this.year = data.leaveYear;
      this.GetLeaveGrantedDetails(this.UID);
    }
  }
  //ngOnInit() {
  //  //this.GetLeaveBalanceSummary(2499, 2023);
  ////  this.GetLeaveGrantedDetails(this.UID);


  //}

  GetLeaveGrantedDetails(uid: number) {
    this.isLoadingResults = true;
    this._leaveService.getLeaveGrantedDetails(uid, this.year, this.leaveBalanceId).subscribe(result => {
      if (result != null) {
        this.LeaveGrantedDetails = result.filter((x: any) => x.status != 'Opening Balance');
        //this.LeaveGrantedDetails.leavetype = this.leavetype;
      }
      this.isLoadingResults = false;

    }, error => {
      this.isLoadingResults = false;
      console.log(error);
    });
  }



  onNoClick(): void {
    this.dialogRef.close()
  }
}

@Component({
  templateUrl: 'viewleavesummary.details.html',
  animations: [routerTransition()],
  styleUrls: ['./leave-balance.component.css'],
})
export class ViewLeaveSummaryDetails {
  //public LeaveBalanceSummary: any[] = [];
  isLoadingResults: boolean = false;
  public leaveBalanceId: number;
  public date: Date = new Date();
  public UID: number;
  public year: number = this.date.getFullYear();
  public LeaveDetails: any;
  // public empName: string;
  // public empId: number;
  public employeeNo: number; //= 1011382;
  public employeeName: string; //= 'Prranjul Srivastav';

  constructor(public dialogRef: MatDialogRef<ViewLeaveSummaryDetails>, private _leaveService: LeaveService,
    private _empService: EmployeeService,
    @Inject(MAT_DIALOG_DATA) public data: PopupDetails,
    public dialog: MatDialog) {
    //this.UID = parseInt(localStorage.getItem("uid"));
    if (data) {
      this.leaveBalanceId = data.leavebalanceId;
      this.UID = data.employeeUID;
      this.getEmployeedetails(this.UID);
      this.LoadEmployeeLeaveGrid(this.UID);
      this.year = data.leaveYear;
    }
  }

  //ngOnInit() {
  //  this.LoadEmployeeLeaveGrid(2499);
  //  this.getEmployeedetails(2499);


  //}


  LoadEmployeeLeaveGrid(uid: number) {
    this.isLoadingResults = true;
    this._leaveService.loadEmployeeLeaveList(uid).subscribe(result => {
      if (result != null)
        this.LeaveDetails = result.filter(x => x.leaveTransactionList.leaveBalanceId == this.leaveBalanceId && x.leaveTransactionList.leaveYear == this.year);
      //console.log(this.LeaveDetails);
      this.isLoadingResults = false;

    }, error => {
      this.isLoadingResults = false;
      //console.log(error);
    });
  }



  getEmployeedetails(uid: number) {
    this._empService.loadEmployeeDetailsById(uid).subscribe(result => {
      if (result != null) {
        this.employeeNo = result.employeeNo;
        this.employeeName = result.fullName;
      }
      this.isLoadingResults = false;
    }, error => {
      this.isLoadingResults = false;
      console.log(error);
    });
  }

  onNoClick(): void {
    this.dialogRef.close()
  }

}




