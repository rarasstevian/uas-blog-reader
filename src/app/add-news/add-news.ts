import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PostService } from '../services/post';

@Component({
  selector: 'app-add-news',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './add-news.html',
  styleUrl: './add-news.css',
})
export class AddNews {
  postForm: FormGroup;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private postService: PostService,
    private router: Router,
  ) {
    // Inisialisasi Form dengan validasi
    this.postForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      body: ['', [Validators.required, Validators.minLength(10)]],
      userId: [1], // Default userId karena tidak ada sistem login
    });
  }

  onSubmit(): void {
    if (this.postForm.invalid) {
      return;
    }

    this.isSubmitting = true;

    this.postService.addPost(this.postForm.value).subscribe({
      next: (response) => {
        alert(`Berhasil! Post baru ditambahkan dengan ID: ${response.id}`);
        this.isSubmitting = false;
        this.router.navigate(['/posts']); // Arahkan kembali ke daftar post
      },
      error: (err) => {
        alert('Terjadi kesalahan saat menambahkan post.');
        this.isSubmitting = false;
        console.error(err);
      },
    });
  }
}
