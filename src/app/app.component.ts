
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, model, signal } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { MatMomentDateModule, MomentDateAdapter } from '@angular/material-moment-adapter';
import { MatButtonModule } from '@angular/material/button';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from "@angular/material/divider";
import { MatFormField, MatFormFieldModule, MatLabel } from "@angular/material/form-field";
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTableModule } from '@angular/material/table';
import { MatTimepickerModule } from '@angular/material/timepicker';
import { MatToolbarModule } from '@angular/material/toolbar';
import * as moment from 'moment-jalaali';
import Swal from 'sweetalert2';
import data from '../assets/data/data.json';
import { DataService, InsuranceProduct } from './data.service';
import { DialogOverview } from './insurance-products/dialog-overview';
import { JalaliDatePipe } from './jalali-date.pipe';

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
interface coverageType {
  id: number;
  name: string;
  code: string;
  centInsCode: number;
  parentId: number;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatIconModule,
    MatTableModule,
    MatSlideToggleModule,
    JalaliDatePipe,
    MatButtonModule,
    MatDialogModule,
    MatDatepickerModule,
    MatFormField,
    MatLabel,
    FormsModule,
    MatTimepickerModule,
    MatMomentDateModule,
    MatFormFieldModule,
    MatInputModule,
    MatMenuModule,
    MatDividerModule
  ],
  providers: [
    { provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE] },
    { provide: MAT_DATE_FORMATS, useValue: JALALI_FORMATS }
  ],

  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  // products: InsuranceProduct[] = [];
  showEditForm = false;
  products: any;
  value!: Date;
  newItem: Partial<coverageType> = {};
  displayedColumns: string[] = [
    'id',
    'name',
    'introductionDate',
    'supportDiscontinuationDate',
    'comment',
    'isActive',
    'actions'
  ];
  readonly animal = signal('');
  readonly name = model('');
  readonly dialog = inject(MatDialog);
  selectedDate = '2020-12-12'
  menuItems: string[] = ['Item 1', 'Item 2'];
  constructor(private dataService: DataService, private dialogService: MatDialog, private cdRef: ChangeDetectorRef) {
    moment.loadPersian({ dialect: 'persian-modern', usePersianDigits: false });
  }

  ngOnInit(): void {
    // this.loadProducts();
    this.products = data.result
  }
  openDialog(): void {
    const dialogRef = this.dialogService.open(DialogOverview, {
      width: '400px',
      data: { message: 'Hello from parent!' } // optional data
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog closed with result:', result);
      if (result) {
        this.products = [...this.products, result];
        this.cdRef.detectChanges();
      }
    });
  }

  loadProducts(): void {
    this.dataService.getInsuranceProducts().subscribe(
      (response: any) => {
        this.products = response.result;
      },
      (error) => {
        console.error('Error loading products:', error);
      }
    );
  }

  editProduct(product: InsuranceProduct): void {
    console.log('Edit product:', product);
  }

  deleteProduct(product: InsuranceProduct): void {
    console.log('Delete product:', product);
  }
  addItem(element: any) {
    this.showEditForm = !this.showEditForm
    if (this.newItem.name && this.newItem.code && this.newItem.centInsCode && this.newItem.parentId) {
      const newId = element.coverageType.length + 1;
      element.coverageType = [...element.coverageType, {
        id: newId,
        name: this.newItem.name,
        code: this.newItem.code,
        centInsCode: this.newItem.centInsCode,
        parentId: this.newItem.parentId,
      } as coverageType];
      this.newItem = {};
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "ذخیره شد",
        showConfirmButton: false,
        timer: 1000
      });
    } else if (!this.showEditForm) {
      this.showEditForm = !this.showEditForm
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: "تمامی موارد را وارد کنید",
        showConfirmButton: false,
        timer: 1000
      });
    }
  }
  cancelAddItem() {
    this.showEditForm = !this.showEditForm
    this.newItem = {};
  }
}