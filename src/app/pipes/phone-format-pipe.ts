import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'phoneFormat'
})
export class PhoneFormatPipe implements PipeTransform {

  transform(value: string): string {
    if (!value) return value;
    return `+91 ${value.substring(0,5)}-${value.substring(5)}`;
  }

}
