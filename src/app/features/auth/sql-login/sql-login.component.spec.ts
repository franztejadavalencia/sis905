import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SqlLoginComponent } from './sql-login.component';

describe('SqlLoginComponent', () => {
  let component: SqlLoginComponent;
  let fixture: ComponentFixture<SqlLoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SqlLoginComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SqlLoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
