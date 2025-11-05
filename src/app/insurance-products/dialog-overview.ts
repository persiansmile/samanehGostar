import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatMomentDateModule } from '@angular/material-moment-adapter';
import { MatButtonModule } from '@angular/material/button';
import { DateAdapter, MatOption } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import * as jalaali from 'jalaali-js';
import moment from 'moment-jalaali';
import Swal from 'sweetalert2';
import { JalaliDatePipe } from "../jalali-date.pipe";
import { JalaaliDateAdapter } from './jalaali-date-adapter';

export interface DialogData {
  animal: string;
  name: string;
}
export const MY_DATE_FORMATS = {
  parse: {
    dateInput: 'YYYY/MM/DD',
  },
  display: {
    dateInput: 'YYYY/MM/DD',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};
export const JALALI_FORMATS = {
  parse: {
    dateInput: 'jYYYY/jMM/jDD',
  },
  display: {
    dateInput: 'jYYYY/jMM/jDD',
    monthYearLabel: 'jYYYY jMMMM',
    dateA11yLabel: 'jYYYY/jMM/jDD',
    monthYearA11yLabel: 'jYYYY jMMMM',
  },
};

@Component({
  selector: 'dialog-overview',
  templateUrl: './dialog-overview.html',
  styleUrls: ['./dialog-overview.scss'],
  imports: [
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatButtonModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatDatepickerModule,
    MatOption,
    ReactiveFormsModule,
    MatIconModule,
    MatDividerModule,
    MatSelectModule,
    MatMomentDateModule,
    CommonModule,
    JalaliDatePipe
  ],
  providers: [
    { provide: DateAdapter, useClass: JalaaliDateAdapter },

  ]
})
export class DialogOverview {
  states = [
    { value: 'true', viewValue: 'فعال' },
    { value: 'false', viewValue: 'غیر فعال' },
  ];
  productForm: FormGroup;

  constructor(private fb: FormBuilder, @Inject(MAT_DIALOG_DATA) public data: any, public dialogRef: MatDialogRef<DialogOverview>) {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      id: ['', Validators.required],
      startDate: [''],
      stopDate: [''],
      isActive: [''],
      comment: [''],
    });
  }
  ngOnInit(): void {
    const m = moment('2025-11-05', 'YYYY-MM-DD');
    console.log(m.format('jYYYY/jMM/jDD'));
  }

  onSubmit() {
    console.log('this.productForm',this.productForm);
    console.log('this.productForm.valid',this.productForm.valid);
    
    if (this.productForm.valid) {
      console.log(this.productForm.value);
      this.dialogRef.close(this.productForm.value);
    } else {
      console.error('خطا در ورودی ها');
      Swal.fire({
        icon: "error",
        title: "فیلدهای اجباری را پر کنید",
      });
    }
  }
  onCancel() {
    console.log(this.productForm.value);
    this.dialogRef.close();
  }
}
