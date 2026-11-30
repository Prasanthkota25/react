import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { ApplicationURL } from '../../models/applicationURLs';
import { Module, Submodule } from '../../models/moduleClaimModel';
import { routerTransition } from '../../router.animations';
import { HeaderComponent } from '../header/header.component';
import { DynamicMenuService } from '../../services/dynamicmenu.service';
import { EmployeeService } from '../../services/employeeService';

@Component({
    selector: 'menu-dashboard',
    templateUrl: './menu-dashboard.html',
    styleUrls: ['./home.component.css'],
    animations: [routerTransition()],
    providers: [DynamicMenuService, EmployeeService]
})
export class MenuDashboard implements OnInit {
    titleName: string;
    moduleMasterId: number;
    public modules: Module[];
    submodules: Submodule[];
    selected: any;
    item: any;
    constructor(private http: HttpClient,
        private _applicationUrl: ApplicationURL,
        private _route: Router,
        private dataService: DynamicMenuService,
        private _employeeService: EmployeeService) {
        let mId = localStorage.getItem("moduleMasterId");
        if (mId) {
            this.moduleMasterId = parseInt(mId);
        } else {
            this._route.navigate(["/home"]);
        }
    }

    ngOnInit(): void {

        var retrievedObject = localStorage.getItem('bindModules');
        this.modules = JSON.parse(retrievedObject);
        let subModuleList: any = this.modules.filter(x => x.id == this.moduleMasterId)[0];
        
        this.submodules = subModuleList.submodules;
        this.titleName = subModuleList.moduleName;
    }

    select(item: any) {
        this.selected = item;

    };

    isActive(item: any) {
        return this.selected === item;
    }

    redirectSubModuleByName(moduleUrl: string, subModuleName: string, id: number, relativeUrl: string) {    
        localStorage.setItem('ReportMasterId', '0');
        localStorage.setItem('ChildReportMasterId', '0');
        localStorage.setItem("subModuleMasterId", id.toString());
        localStorage.setItem("moduleLevelSecond", moduleUrl);
        if (moduleUrl == "recruitment-request")
            localStorage.removeItem("RecruitmentMasterObj");
        if (moduleUrl =="expense") {
            localStorage.removeItem("ExpenseparamJson");
        }
        if (moduleUrl == "edit-employee-information" || moduleUrl == "employee-list") {
            localStorage.removeItem("CoreHREmpObj");
        }
        if (moduleUrl == "sg-edit-employee-information" || moduleUrl == "sg-employee-information-list") {
            localStorage.removeItem("sgCoreHREmpObj");
        }
        if (moduleUrl == "purchase-request-non-consultant") {
            localStorage.setItem("PrNumber", "0");
            localStorage.setItem("isPendingPR", "2");
        } if (moduleUrl == "generate-non-consultant-po") {
            localStorage.setItem("poListIem", JSON.stringify(""));
            localStorage.setItem("POStatus", "2");
        } if (subModuleName == "Raise Incident") {
            localStorage.setItem("selfIncident", "1");
        }
        if (subModuleName == "Raise Incident For Others") {
            localStorage.setItem("selfIncident", "0");
        }
        if (moduleUrl == "assign-incident-list") {
            localStorage.setItem("assignIncidentPage", '0');
        }
        if (moduleUrl == "assign-service-request-list") {
            localStorage.setItem("assignSRPage", '0');
        }
       
        localStorage.setItem("moduleLevelSecond", subModuleName);
        
        let trimtitle = this.titleName.toLocaleLowerCase().replace(" ", "");
        this._route.navigate(["/" + trimtitle + "/" + moduleUrl]);
    }
}




