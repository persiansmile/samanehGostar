import { Injectable } from '@angular/core';
import { NativeDateAdapter } from '@angular/material/core';
import moment from 'moment-jalaali';

@Injectable()
export class JalaaliDateAdapter extends NativeDateAdapter {
  override parse(value: any): Date | null {
    if (typeof value === 'string') {
      const momentDate = moment(value, 'jYYYY/jM/jD', true);
      return momentDate.isValid() ? momentDate.toDate() : null;
    }
    return value ? new Date(value) : null;
  }
  override format(date: Date, displayFormat: Object): string {
    return moment(date).format('jYYYY/jM/jD');
  }
  override isValid(date: any): boolean {
    return moment(date, 'jYYYY/jM/jD', true).isValid();
  }
  createMoment(date: Date): moment.Moment {
    return moment(date);
  }
}
