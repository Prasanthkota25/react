import {
  Component,
  Inject,
  PLATFORM_ID,
  ViewEncapsulation
} from '@angular/core';

import { isPlatformBrowser, CommonModule, DatePipe } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';

@Component({
  selector: 'app-apply-leave',
  standalone: true,
  templateUrl: './applyleave.html',
  styleUrls: ['./applyleave.css'],

  imports: [
    CommonModule,
    ReactiveFormsModule
  ],

  providers: [DatePipe],

  // ✅ FIX FOR CSS NOT APPLYING
  encapsulation: ViewEncapsulation.None
})
export class ApplyLeaveComponent {

  leav: any;
  ButtonText: string = 'Submit';
  leaveList: any[] = [];
  ccList: any[] = [];
  PageNumber: number = 1;
  maxLength: number = 20;

  applyLeaveForm!: FormGroup;

  UID: number = 0;
  TenantMasterId: number = 0;
  employeeMaster: any = {};

  dataSource = new MatTableDataSource<any>();

  PageSize: number = 10;

  FromDate: any;
  ToDate: any;
  minToDate: any;
  daysofleave: number = 0;

  currYear: number = new Date().getFullYear();

  selectedEmployee: any[] = [];
  managerUID: any;
  leaveBalanceId: any;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {

    // ✅ SAFE localStorage usage (NO CRASH)
    if (isPlatformBrowser(this.platformId)) {

      this.UID = Number(localStorage.getItem('UID'));
      this.TenantMasterId = Number(localStorage.getItem('tenantMasterId'));

      const retrievedObject =
        localStorage.getItem('loadEmployeeDetailsById');

      this.employeeMaster = retrievedObject
        ? JSON.parse(retrievedObject)
        : {};
    }

    this.initializeApplyLeaveForm();
  }

  ngOnInit(): void {}

  // ================= FORM =================
  initializeApplyLeaveForm(): void {
    this.applyLeaveForm = this.fb.group({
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

  // ================= SUBMIT =================
  onLeaveSubmit(): void {
    if (this.applyLeaveForm.invalid) return;

    const form = this.applyLeaveForm.value;

    const LeaveObj = {
      leaveBalanceId: this.leaveBalanceId,
      startDate: form.startDate,
      endDate: form.endDate,
      noOfDays: this.daysofleave,
      contactNumber: form.contactNumber,
      address: form.address,
      employeeRemarks: form.employeeRemarks,
      uid: this.UID,
      managerUID: this.managerUID,
      status: 1
    };

    console.log('Leave Submitted:', LeaveObj);

    this.ResetApplyLeave();
  }

  // ================= RESET =================
  ResetApplyLeave(): void {
    this.applyLeaveForm.reset();
    this.selectedEmployee = [];
    this.daysofleave = 0;
    this.FromDate = null;
    this.ToDate = null;
  }

  // ================= PAGINATION =================
  nextPage() {
    this.PageNumber++;
  }

  previousPage() {
    if (this.PageNumber > 1) this.PageNumber--;
  }
}