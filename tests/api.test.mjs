import '@angular/compiler';
import 'zone.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const lib = await import('../dist/fesm2022/solidexpert-ngx-validation.mjs');

const VALIDATOR_NAMES = [
  'base64',
  'creditCard',
  'date',
  'dateISO',
  'digits',
  'email',
  'equal',
  'equalTo',
  'gt',
  'gte',
  'json',
  'lt',
  'lte',
  'max',
  'maxDate',
  'min',
  'minDate',
  'notEqual',
  'notEqualTo',
  'number',
  'phone',
  'range',
  'rangeLength',
  'url',
  'uuid'
];

const DIRECTIVES = [
  'Base64Validator',
  'CreditCardValidator',
  'DateValidator',
  'DateISOValidator',
  'DigitsValidator',
  'EmailValidator',
  'EqualValidator',
  'EqualToValidator',
  'GreaterThanValidator',
  'GreaterThanEqualValidator',
  'JSONValidator',
  'LessThanValidator',
  'LessThanEqualValidator',
  'MaxValidator',
  'MaxDateValidator',
  'MinValidator',
  'MinDateValidator',
  'NotEqualValidator',
  'NotEqualToValidator',
  'NumberValidator',
  'PhoneValidator',
  'RangeValidator',
  'RangeLengthValidator',
  'UrlValidator',
  'UUIDValidator'
];

function control(value, extras = {}) {
  return { value, ...extras };
}

test('keeps CustomValidators and CustomFormsModule', () => {
  assert.equal(typeof lib.CustomFormsModule, 'function');
  for (const name of VALIDATOR_NAMES) {
    assert.equal(typeof lib.CustomValidators[name], 'function', name);
  }
  for (const name of DIRECTIVES) {
    assert.equal(typeof lib[name], 'function', name);
  }
});

test('pattern validators accept documented values and skip empty controls', () => {
  const { CustomValidators: v } = lib;

  assert.equal(v.email(control('')), null);
  assert.equal(v.email(control('user@example.com')), null);
  assert.ok(v.email(control('not-an-email')).email);

  assert.equal(v.digits(control('12345')), null);
  assert.ok(v.digits(control('12a')).digits);

  assert.equal(v.number(control('1,234.50')), null);
  assert.ok(v.number(control('12a')).number);

  assert.equal(v.url(control('https://example.com/path')), null);
  assert.ok(v.url(control('not a url')).url);

  assert.equal(v.date(control('2016-09-09')), null);
  assert.equal(v.dateISO(control('2016-09-09')), null);
  assert.ok(v.dateISO(control('09/09/2016')).dateISO);

  assert.equal(v.json(control('{"a":1}')), null);
  assert.equal(v.json(control('[1]')), null);
  assert.ok(v.json(control('1')).json);
  assert.ok(v.json(control('{')).json);

  assert.equal(v.base64(control('bWFu')), null);
  assert.ok(v.base64(control('not base64')).base64);

  assert.equal(v.creditCard(control('4111111111111111')), null);
  assert.ok(v.creditCard(control('4111111111111112')).creditCard);

  assert.equal(v.uuid('4')(control('550e8400-e29b-41d4-a716-446655440000')), null);
  assert.ok(v.uuid('3')(control('550e8400-e29b-41d4-a716-446655440000')).uuid);
  assert.equal(v.uuid('all')(control('550e8400-e29b-41d4-a716-446655440000')), null);
});

test('numeric and length validators keep their error keys', () => {
  const { CustomValidators: v } = lib;

  assert.equal(v.min(10)(control(10)), null);
  assert.equal(v.min(10)(control(9)).min, true);
  assert.equal(v.max(20)(control(20)), null);
  assert.equal(v.max(20)(control(21)).max, true);
  assert.equal(v.gt(10)(control(11)), null);
  assert.ok(v.gt(10)(control(10)).gt);
  assert.equal(v.gte(10)(control(10)), null);
  assert.ok(v.gte(10)(control(9)).gte);
  assert.equal(v.lt(20)(control(19)), null);
  assert.ok(v.lt(20)(control(20)).lt);
  assert.equal(v.lte(20)(control(20)), null);
  assert.ok(v.lte(20)(control(21)).lte);
  assert.equal(v.range([10, 20])(control(15)), null);
  assert.equal(v.range([10, 20])(control(9)).range, true);
  assert.equal(v.rangeLength([5, 9])(control('hello')), null);
  assert.ok(v.rangeLength([5, 9])(control('hey')).rangeLength);
  assert.equal(v.min(10)(control('')), null);
});

test('comparison validators compare control values', () => {
  const { CustomValidators: v } = lib;

  assert.equal(v.equal('xxx')(control('xxx')), null);
  assert.ok(v.equal('xxx')(control('yyy')).equal);
  assert.equal(v.notEqual('xxx')(control('yyy')), null);
  assert.ok(v.notEqual('xxx')(control('xxx')).notEqual);

  const password = control('secret', {
    valueChanges: { subscribe() { return { unsubscribe() {} }; } }
  });
  const same = control('secret', { updateValueAndValidity() {} });
  const different = control('other', { updateValueAndValidity() {} });

  assert.equal(v.equalTo(password)(same), null);
  assert.ok(v.equalTo(password)(different).equalTo);
  assert.equal(v.notEqualTo(password)(different), null);
  assert.ok(v.notEqualTo(password)(same).notEqualTo);
});

test('date bounds and phone countries', () => {
  const { CustomValidators: v } = lib;

  assert.equal(v.minDate('2016-09-09')(control('2016-09-09')), null);
  assert.ok(v.minDate('2016-09-09')(control('2016-09-08')).minDate);
  assert.equal(v.maxDate('2016-09-09')(control('2016-09-09')), null);
  assert.ok(v.maxDate('2016-09-09')(control('2016-09-10')).maxDate);

  assert.equal(v.phone('US')(control('+14155552671')), null);
  assert.equal(v.phone('zh-CN')(control('')), null);
  assert.ok(v.phone('CN')(control('123')).phone);
});
