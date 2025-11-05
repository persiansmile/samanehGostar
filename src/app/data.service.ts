// data.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HttpClientModule } from '@angular/common/http';
export interface CoverageType {
  id: number;
  name: string;
  code: string;
  centInsCode: string;
  parentId: number;
}

export interface InsuranceProduct {
  id: number;
  coverageType: CoverageType[];
  code: string;
  name: string;
  introductionDate: string; // تاریخ خرید
  supportDiscontinuationDate: string; // تاریخ توقف
  comment: string; // شرح
  isActive: boolean; // وضعیت
}

export interface ApiResponse {
  result: InsuranceProduct[];
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private dataUrl = '../assets/data/data.json';

  constructor(private http: HttpClient) { }
  getInsuranceProducts(): Observable<ApiResponse> {
    return this.http.get<any>(this.dataUrl);
  }
}