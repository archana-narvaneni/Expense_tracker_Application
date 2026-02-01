import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../services/expense.service';
import { Expense } from '../models/expense';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './items.component.html'
})
export class ItemsComponent implements OnInit {

  expenses: Expense[] = [];
  expense: Expense = this.emptyExpense();
  editing = false;

  constructor(private service: ExpenseService) {}

  ngOnInit() {
    this.loadExpenses();
  }

  emptyExpense(): Expense {
    return {
      budget: 0,
      totalExpense: 0,
      remaining: 0,
      date: '',
      time: '',
      description: '',
      amount: 0,
      paymentMode: ''
    };
  }

  loadExpenses() {
    this.service.getAll().subscribe(data => {
      this.expenses = data;
    });
  }

  submit() {
    if (this.editing && this.expense.id) {
      // UPDATE
      this.service.update(this.expense).subscribe(updated => {
        const index = this.expenses.findIndex(e => e.id === updated.id);
        this.expenses[index] = updated;
        this.resetForm();
      });
    } else {
      // CREATE
      this.service.add(this.expense).subscribe(saved => {
        this.expenses.push(saved);   // 🔥 THIS WAS MISSING
        this.resetForm();
      });
    }
  }

  editExpense(e: Expense) {
    this.expense = { ...e };
    this.editing = true;
  }

  deleteExpense(id: number) {
    this.service.delete(id).subscribe(() => {
      this.expenses = this.expenses.filter(e => e.id !== id);
    });
  }

  resetForm() {
    this.expense = this.emptyExpense();
    this.editing = false;
  }
}
