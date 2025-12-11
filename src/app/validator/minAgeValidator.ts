import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function minAgeValidator(minAge: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value == null || value === '') return null; // ignore empty value
    return value >= minAge ? null : { minAge: { requiredAge: minAge, actual: value } };
  };
}
