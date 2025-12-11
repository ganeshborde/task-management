import { ValidatorFn, AbstractControl, ValidationErrors } from "@angular/forms";

export function forbiddenNames(names: string[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (!value) return null;
    return names.includes(value) ? { forbiddenName: { value } } : null;
  };
}



