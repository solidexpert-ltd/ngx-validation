/**
 * Public API of @solidexpert/ngx-validation.
 * Validator names and directive selectors match yuyang041060120/ng2-validation.
 */
import { NgModule } from '@angular/core';

import { base64, Base64Validator } from './base64';
import { creditCard, CreditCardValidator } from './credit-card';
import { date, DateValidator } from './date';
import { dateISO, DateISOValidator } from './date-ios';
import { digits, DigitsValidator } from './digits';
import { email, EmailValidator } from './email';
import { equal, EqualValidator } from './equal';
import { equalTo, EqualToValidator } from './equal-to';
import { gt, GreaterThanValidator } from './greater-than';
import { gte, GreaterThanEqualValidator } from './greater-than-equal';
import { json, JSONValidator } from './json';
import { lt, LessThanValidator } from './less-than';
import { lte, LessThanEqualValidator } from './less-than-equal';
import { max, MaxValidator } from './max';
import { maxDate, MaxDateValidator } from './max-date';
import { min, MinValidator } from './min';
import { minDate, MinDateValidator } from './min-date';
import { notEqual, NotEqualValidator } from './not-equal';
import { notEqualTo, NotEqualToValidator } from './not-equal-to';
import { number, NumberValidator } from './number';
import { phone, PhoneValidator } from './phone';
import { range, RangeValidator } from './range';
import { rangeLength, RangeLengthValidator } from './range-length';
import { url, UrlValidator } from './url';
import { uuid, UUIDValidator } from './uuid';

export {
  base64,
  Base64Validator,
  creditCard,
  CreditCardValidator,
  date,
  DateValidator,
  dateISO,
  DateISOValidator,
  digits,
  DigitsValidator,
  email,
  EmailValidator,
  equal,
  EqualValidator,
  equalTo,
  EqualToValidator,
  gt,
  GreaterThanValidator,
  gte,
  GreaterThanEqualValidator,
  json,
  JSONValidator,
  lt,
  LessThanValidator,
  lte,
  LessThanEqualValidator,
  max,
  MaxValidator,
  maxDate,
  MaxDateValidator,
  min,
  MinValidator,
  minDate,
  MinDateValidator,
  notEqual,
  NotEqualValidator,
  notEqualTo,
  NotEqualToValidator,
  number,
  NumberValidator,
  phone,
  PhoneValidator,
  range,
  RangeValidator,
  rangeLength,
  RangeLengthValidator,
  url,
  UrlValidator,
  uuid,
  UUIDValidator
};

export const CustomValidators = {
  base64,
  creditCard,
  date,
  dateISO,
  digits,
  email,
  equal,
  equalTo,
  gt,
  gte,
  json,
  lt,
  lte,
  max,
  maxDate,
  min,
  minDate,
  notEqual,
  notEqualTo,
  number,
  phone,
  range,
  rangeLength,
  url,
  uuid
};

@NgModule({
  imports: [
    Base64Validator,
    CreditCardValidator,
    DateValidator,
    DateISOValidator,
    DigitsValidator,
    EmailValidator,
    EqualValidator,
    EqualToValidator,
    GreaterThanValidator,
    GreaterThanEqualValidator,
    JSONValidator,
    LessThanValidator,
    LessThanEqualValidator,
    MaxValidator,
    MaxDateValidator,
    MinValidator,
    MinDateValidator,
    NotEqualValidator,
    NotEqualToValidator,
    NumberValidator,
    PhoneValidator,
    RangeValidator,
    RangeLengthValidator,
    UrlValidator,
    UUIDValidator
  ],
  exports: [
    Base64Validator,
    CreditCardValidator,
    DateValidator,
    DateISOValidator,
    DigitsValidator,
    EmailValidator,
    EqualValidator,
    EqualToValidator,
    GreaterThanValidator,
    GreaterThanEqualValidator,
    JSONValidator,
    LessThanValidator,
    LessThanEqualValidator,
    MaxValidator,
    MaxDateValidator,
    MinValidator,
    MinDateValidator,
    NotEqualValidator,
    NotEqualToValidator,
    NumberValidator,
    PhoneValidator,
    RangeValidator,
    RangeLengthValidator,
    UrlValidator,
    UUIDValidator
  ]
})
export class CustomFormsModule {
}
