import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

export interface Process {
  processId: string;
  name: string;
  description: string;
  department: string;
  dateCreated: string;
}

@Component({
  selector: 'app-exception-management',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    MatTabsModule,
    MatTableModule,
    MatMenuModule,
    MatDialogModule,
  ],
  templateUrl: './exception-management.html',
  styleUrls: ['./exception-management.scss'],
})
export class ExceptionManagement {
  selectedTabIndex = 0;
  displayedColumns: string[] = [
    'processId',
    'name',
    'description',
    'department',
    'dateCreated',
    'actions',
  ];

  processDataSource: Process[] = [
    {
      processId: 'PROC001',
      name: 'Account Reconciliation',
      description: 'Monthly reconciliation of all accounts',
      department: 'Finance',
      dateCreated: '1/1/2025',
    },
    {
      processId: 'PROC002',
      name: 'Vendor Payment Processing',
      description: 'Daily backup and disaster recovery procedures',
      department: 'IT',
      dateCreated: '1/1/2025',
    },
    {
      processId: 'PROC003',
      name: 'Employee Onboarding',
      description: 'Inventory tracking and stock management',
      department: 'Operations',
      dateCreated: '1/1/2025',
    },
    {
      processId: 'PROC004',
      name: 'Data Backup & Recovery',
      description: 'Process for approving and executing vendor payments',
      department: 'Finance',
      dateCreated: '1/1/2025',
    },
    {
      processId: 'PROC005',
      name: 'Account Reconciliation',
      description: 'Standard onboarding process for new employees',
      department: 'Human Resources',
      dateCreated: '1/1/2025',
    },
    {
      processId: 'PROC006',
      name: 'Inventory Management',
      description: 'Approving and executing vendor payments',
      department: 'Finance',
      dateCreated: '1/1/2025',
    },
    {
      processId: 'PROC007',
      name: 'Data Backup & Recovery',
      description: 'Backup and disaster recovery procedures',
      department: 'IT',
      dateCreated: '1/1/2025',
    },
    {
      processId: 'PROC003',
      name: 'Employee Onboarding',
      description: 'Inventory tracking and stock management',
      department: 'Operations',
      dateCreated: '1/1/2025',
    },
  ];

  constructor(private dialog: MatDialog) {}

  openAddProcessDialog() {
    // We'll create this dialog component next
    console.log('Open add process dialog');
  }
}
