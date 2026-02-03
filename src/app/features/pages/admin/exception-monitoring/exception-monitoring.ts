import { Component, OnInit } from '@angular/core';
import { CommonModule, TitleCasePipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

export interface Exception {
  id: string;
  process: string;
  category: string;
  auditee: string;
  auditeeId: string;
  department: string;
  status: 'open' | 'in progress' | 'closed';
  risk: 'high' | 'medium' | 'low';
  created: Date;
  expectedClosure: Date;
  isOverdue?: boolean;
}

@Component({
  selector: 'app-exception-monitoring',
  templateUrl: './exception-monitoring.html',
  styleUrls: ['./exception-monitoring.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    MatCardModule,
    MatButtonModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatButtonToggleModule,
    TitleCasePipe,
    DatePipe,
  ],
})
export class ExceptionMonitoring implements OnInit {
  displayedColumns: string[] = [
    'exceptionId',
    'processCategory',
    'auditee',
    'department',
    'status',
    'risk',
    'expectedClosure',
    'action',
  ];

  exceptions: Exception[] = [
    {
      id: 'EXC001',
      process: 'Account Reconciliation',
      category: 'Missing Documentation',
      auditee: 'Sarah Johnson',
      auditeeId: 'AUBE001',
      department: 'Finance',
      status: 'open',
      risk: 'high',
      created: new Date('2025-12-15'),
      expectedClosure: new Date('2026-01-15'),
      isOverdue: true,
    },
    {
      id: 'EXC002',
      process: 'Vendor Payment Processing',
      category: 'Duplicate Payment',
      auditee: 'Sarah Johnson',
      auditeeId: 'AUBE001',
      department: 'Finance',
      status: 'in progress',
      risk: 'high',
      created: new Date('2025-12-20'),
      expectedClosure: new Date('2026-01-15'),
      isOverdue: true,
    },
    {
      id: 'EXC003',
      process: 'Employee Onboarding',
      category: 'Incomplete Background Check',
      auditee: 'Mike Peterson',
      auditeeId: 'AUBE002',
      department: 'Human Resources',
      status: 'closed',
      risk: 'high',
      created: new Date('2025-11-30'),
      expectedClosure: new Date('2025-12-30'),
      isOverdue: false,
    },
    {
      id: 'EXC004',
      process: 'Data Backup & Recovery',
      category: 'Backup Failed',
      auditee: 'Tom Harrison',
      auditeeId: 'AUBE003',
      department: 'IT',
      status: 'in progress',
      risk: 'high',
      created: new Date('2025-12-05'),
      expectedClosure: new Date('2026-01-05'),
      isOverdue: true,
    },
    {
      id: 'EXC005',
      process: 'Inventory Management',
      category: 'Stock Count Variance',
      auditee: 'Rachel Green',
      auditeeId: 'AUBE004',
      department: 'Operations',
      status: 'open',
      risk: 'medium',
      created: new Date('2025-12-20'),
      expectedClosure: new Date('2026-01-20'),
      isOverdue: false,
    },
    {
      id: 'EXC006',
      process: 'Account Reconciliation',
      category: 'Reconciliation Variance',
      auditee: 'Sarah Johnson',
      auditeeId: 'AUBE001',
      department: 'Finance',
      status: 'open',
      risk: 'high',
      created: new Date('2025-12-12'),
      expectedClosure: new Date('2026-01-12'),
      isOverdue: true,
    },
  ];

  totalExceptions = 6;
  openExceptions = 3;
  inProgressExceptions = 2;
  closedExceptions = 1;

  searchText = '';
  selectedDepartment = '';
  selectedStatus = '';
  selectedRisk = '';

  currentView: 'list' | 'chart' = 'list';

  departments = ['Finance', 'Human Resources', 'IT', 'Operations'];
  statuses = ['open', 'in progress', 'closed'];
  riskLevels = ['high', 'medium', 'low'];

  constructor() {}

  ngOnInit(): void {
    this.calculateStats();
  }

  calculateStats(): void {
    this.totalExceptions = this.exceptions.length;
    this.openExceptions = this.exceptions.filter((e) => e.status === 'open').length;
    this.inProgressExceptions = this.exceptions.filter((e) => e.status === 'in progress').length;
    this.closedExceptions = this.exceptions.filter((e) => e.status === 'closed').length;
  }

  getFilteredExceptions(): Exception[] {
    return this.exceptions.filter((exception) => {
      const matchesSearch =
        !this.searchText ||
        exception.auditee.toLowerCase().includes(this.searchText.toLowerCase()) ||
        exception.auditeeId.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesDepartment =
        !this.selectedDepartment || exception.department === this.selectedDepartment;

      const matchesStatus = !this.selectedStatus || exception.status === this.selectedStatus;

      const matchesRisk = !this.selectedRisk || exception.risk === this.selectedRisk;

      return matchesSearch && matchesDepartment && matchesStatus && matchesRisk;
    });
  }

  clearFilters(): void {
    this.searchText = '';
    this.selectedDepartment = '';
    this.selectedStatus = '';
    this.selectedRisk = '';
  }

  switchView(view: 'list' | 'chart'): void {
    this.currentView = view;
  }

  viewException(exception: Exception): void {
    console.log('Viewing exception:', exception);
    // Navigate to exception details
  }

  logException(): void {
    console.log('Opening log exception dialog');
    // Open dialog to log new exception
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
