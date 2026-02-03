import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

export interface ReportException {
  id: string;
  process: string;
  department: string;
  auditee: string;
  status: 'open' | 'in progress' | 'closed';
  risk: 'high' | 'medium' | 'low';
  created: Date;
  expectedClosure: Date;
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
  ],
  templateUrl: './reports.html',
  styleUrls: ['./reports.scss'],
})
export class Reports implements OnInit {
  displayedColumns: string[] = [
    'id',
    'process',
    'department',
    'auditee',
    'status',
    'risk',
    'created',
    'expectedClosure',
  ];

  exceptions: ReportException[] = [
    {
      id: 'EXC001',
      process: 'Account Reconciliation',
      department: 'Finance',
      auditee: 'Sarah Johnson',
      status: 'open',
      risk: 'high',
      created: new Date('2025-12-20'),
      expectedClosure: new Date('2026-01-15'),
    },
    {
      id: 'EXC002',
      process: 'Vendor Payment Processing',
      department: 'Finance',
      auditee: 'Sarah Johnson',
      status: 'in progress',
      risk: 'high',
      created: new Date('2025-12-28'),
      expectedClosure: new Date('2026-01-15'),
    },
    {
      id: 'EXC003',
      process: 'Employee Onboarding',
      department: 'Human Resources',
      auditee: 'Mike Peterson',
      status: 'closed',
      risk: 'high',
      created: new Date('2025-12-20'),
      expectedClosure: new Date('2025-12-30'),
    },
    {
      id: 'EXC004',
      process: 'Data Backup & Recovery',
      department: 'IT',
      auditee: 'Tom Harrison',
      status: 'in progress',
      risk: 'high',
      created: new Date('2026-01-20'),
      expectedClosure: new Date('2026-01-30'),
    },
    {
      id: 'EXC005',
      process: 'Inventory Management',
      department: 'Operations',
      auditee: 'Rachel Green',
      status: 'open',
      risk: 'medium',
      created: new Date('2026-01-20'),
      expectedClosure: new Date('2026-01-31'),
    },
    {
      id: 'EXC006',
      process: 'Account Reconciliation',
      department: 'Finance',
      auditee: 'Sarah Johnson',
      status: 'open',
      risk: 'high',
      created: new Date('2026-01-12'),
      expectedClosure: new Date('2026-01-12'),
    },
  ];

  totalExceptions = 6;
  openExceptions = 3;
  inProgressExceptions = 2;
  closedExceptions = 1;

  // Risk Analysis
  highRiskCount = 5;
  highRiskPercentage = 83;
  mediumRiskCount = 1;
  mediumRiskPercentage = 17;
  lowRiskCount = 0;
  lowRiskPercentage = 0;
  overdueCount = 3;

  // Filters
  startDate: Date | null = null;
  endDate: Date | null = null;
  selectedStatus = '';
  selectedRisk = '';
  selectedDepartment = '';
  searchAuditeeText = '';

  statuses = ['open', 'in progress', 'closed'];
  riskLevels = ['high', 'medium', 'low'];
  departments = ['Finance', 'Human Resources', 'IT', 'Operations'];

  constructor() {}

  ngOnInit(): void {
    this.calculateStats();
  }

  calculateStats(): void {
    this.totalExceptions = this.exceptions.length;
    this.openExceptions = this.exceptions.filter((e) => e.status === 'open').length;
    this.inProgressExceptions = this.exceptions.filter((e) => e.status === 'in progress').length;
    this.closedExceptions = this.exceptions.filter((e) => e.status === 'closed').length;

    this.highRiskCount = this.exceptions.filter((e) => e.risk === 'high').length;
    this.mediumRiskCount = this.exceptions.filter((e) => e.risk === 'medium').length;
    this.lowRiskCount = this.exceptions.filter((e) => e.risk === 'low').length;

    this.highRiskPercentage = Math.round((this.highRiskCount / this.totalExceptions) * 100);
    this.mediumRiskPercentage = Math.round((this.mediumRiskCount / this.totalExceptions) * 100);
    this.lowRiskPercentage = Math.round((this.lowRiskCount / this.totalExceptions) * 100);
  }

  getFilteredExceptions(): ReportException[] {
    return this.exceptions.filter((exception) => {
      const matchesStartDate = !this.startDate || new Date(exception.created) >= this.startDate;

      const matchesEndDate = !this.endDate || new Date(exception.created) <= this.endDate;

      const matchesStatus = !this.selectedStatus || exception.status === this.selectedStatus;

      const matchesRisk = !this.selectedRisk || exception.risk === this.selectedRisk;

      const matchesDepartment =
        !this.selectedDepartment || exception.department === this.selectedDepartment;

      const matchesAuditee =
        !this.searchAuditeeText ||
        exception.auditee.toLowerCase().includes(this.searchAuditeeText.toLowerCase());

      return (
        matchesStartDate &&
        matchesEndDate &&
        matchesStatus &&
        matchesRisk &&
        matchesDepartment &&
        matchesAuditee
      );
    });
  }

  clearFilters(): void {
    this.startDate = null;
    this.endDate = null;
    this.selectedStatus = '';
    this.selectedRisk = '';
    this.selectedDepartment = '';
    this.searchAuditeeText = '';
  }

  exportReport(): void {
    console.log('Exporting report...');
    // Implement export functionality
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'open':
        return 'warn';
      case 'in progress':
        return 'accent';
      case 'closed':
        return 'primary';
      default:
        return '';
    }
  }

  getRiskColor(risk: string): string {
    switch (risk) {
      case 'high':
        return 'warn';
      case 'medium':
        return 'accent';
      case 'low':
        return 'primary';
      default:
        return '';
    }
  }
}
