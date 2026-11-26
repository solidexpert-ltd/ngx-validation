import { AbstractControl, Validators, ValidatorFn } from '@angular/forms';
import { isValidPhoneNumber, type CountryCode } from 'libphonenumber-js';

import { isPresent } from '../util/lang';

function countryCode(country: string): CountryCode | undefined {
  if (!isPresent(country)) {
    return undefined;
  }

  const value = String(country).trim();
  if (!value) {
    return undefined;
  }

  const region = value.indexOf('-') >= 0 ? value.split('-').pop() : value;
  return (region || value).toUpperCase() as CountryCode;
}

export const phone = (country: string): ValidatorFn => {
  return (control: AbstractControl): { [key: string]: boolean } => {
    if (isPresent(Validators.required(control))) return null;

    const value: string = control.value;

    try {
      return isValidPhoneNumber(value, countryCode(country)) ? null : { phone: true };
    } catch (e) {
      return { phone: true };
    }
  };
};
