# @solidexpert/ngx-validation

<!-- solidexpert-ecosystem-start -->
[![npm version](https://img.shields.io/npm/v/%40solidexpert%2Fngx-validation?color=cb3837&label=npm)](https://www.npmjs.com/package/@solidexpert/ngx-validation) [![Docs](https://img.shields.io/badge/docs-docs.solid.expert-3f78e0)](https://docs.solid.expert/library/ngx-validation) [![Maintained by Solidexpert](https://img.shields.io/badge/maintained%20by-solid.expert-1f2937)](https://solid.expert)

> **Documentation:** [https://docs.solid.expert/library/ngx-validation](https://docs.solid.expert/library/ngx-validation) · **npm:** [`@solidexpert/ngx-validation`](https://www.npmjs.com/package/@solidexpert/ngx-validation) · **GitHub:** [solidexpert-ltd/ngx-validation](https://github.com/solidexpert-ltd/ngx-validation) · **Website:** [solid.expert](https://solid.expert)
<!-- solidexpert-ecosystem-end -->

Angular form validators and template directives, inspired by jQuery Validation.

Maintained by [solidexpert-ltd](https://github.com/solidexpert-ltd).

This package is a port of [yuyang041060120/ng2-validation](https://github.com/yuyang041060120/ng2-validation) (npm `ng2-validation`) to Angular 22. Validator names, `CustomValidators` members, directive selectors, and `CustomFormsModule` are unchanged.

Copyright (c) 2016 YangYang Yu. See [LICENSE](LICENSE).

## Compatibility

| Angular | Package |
|---------|---------|
| 22.x    | `@solidexpert/ngx-validation@^22` |

Peer dependencies accept Angular `^22`. The library is built with Angular 22.3.0 and ng-packagr 22.3.0. Change detection stays on Zone.js.

## Install

```bash
npm install @solidexpert/ngx-validation
```

## Validators

Built in to Angular forms: `required`, `minlength`, `maxlength`, `pattern`.

Provided here:

`rangeLength`, `min`, `gt`, `gte`, `max`, `lt`, `lte`, `range`, `digits`, `number`, `url`, `email`, `date`, `minDate`, `maxDate`, `dateISO`, `creditCard`, `json`, `base64`, `phone`, `uuid`, `equal`, `notEqual`, `equalTo`, `notEqualTo`.

## Template-driven forms

Import `FormsModule` and `CustomFormsModule`.

```typescript
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from '@solidexpert/ngx-validation';

@NgModule({
  imports: [BrowserModule, FormsModule, CustomFormsModule],
  declarations: [AppComponent],
  bootstrap: [AppComponent]
})
export class AppModule {}
```

Standalone components use the same module:

```typescript
@Component({
  standalone: true,
  imports: [FormsModule, CustomFormsModule],
  template: `
    <input type="text" [(ngModel)]="model.field" name="field" #field="ngModel" [rangeLength]="[5, 9]" />
    <p *ngIf="field.errors?.rangeLength">error message</p>
  `
})
export class AppComponent {}
```

Each directive selector matches the validator name (`digits`, `email`, `[min]`, `[equalTo]`, and the rest). Error keys match those names (`field.errors?.email`, `field.errors?.equalTo`).

`phone` takes a country or locale (`phone="CN"` or `phone="zh-CN"`). `uuid` accepts `'3'`, `'4'`, `'5'`, or `'all'` (default).

## Reactive forms

```typescript
import { FormControl, FormGroup } from '@angular/forms';
import { CustomValidators } from '@solidexpert/ngx-validation';

new FormControl('', CustomValidators.rangeLength([5, 9]));
new FormControl('', CustomValidators.min(10));
new FormControl('', CustomValidators.email);
new FormControl('', CustomValidators.phone('zh-CN'));
new FormControl('', CustomValidators.uuid('4'));

const password = new FormControl('', CustomValidators.equal('secret'));
const confirmPassword = new FormControl('', CustomValidators.equalTo(password));
```

`equalTo` and `notEqualTo` take another control and recheck when that control changes.

## License

MIT
