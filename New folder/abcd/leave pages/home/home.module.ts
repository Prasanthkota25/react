import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule, FormGroup, FormControl, Validators, FormBuilder } from '@angular/forms';
import { BizXMaterialModule } from '../../models/BizXMaterialModule';
import { HomeComponent } from './home.component';
import { SGEmployeeInformationComponent } from '../../directives/sg-employee-information/sg-employee-information';

@NgModule({
    imports: [
        CommonModule,
        BizXMaterialModule,
        ReactiveFormsModule,
        FormsModule,
        RouterModule.forChild([
            {
                path: "",
                component: HomeComponent
            }
        ])
    ],
    declarations: [
        HomeComponent,
        SGEmployeeInformationComponent
    ],
    entryComponents: [

    ]
})
export class HomeComponentModule {
    constructor() {
    }
}
