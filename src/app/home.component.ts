import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <section class="page-card">
      <h1>Student Notes Platform</h1>
      <p>Share, browse, and download study notes from classmates in a simple and organized space.</p>
    </section>
  `,
  styles: [
    `
      .page-card {
        max-width: 760px;
        margin: 2.5rem auto;
        padding: 2rem;
        border-radius: 1.75rem;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 30px 80px rgba(15, 23, 42, 0.24);
        backdrop-filter: blur(22px);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }

      .page-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 36px 100px rgba(15, 23, 42, 0.28);
      }

      h1 {
        margin: 0 0 1rem 0;
        font-size: clamp(2rem, 2.5vw, 2.75rem);
        font-weight: 700;
        letter-spacing: -0.04em;
      }

      p {
        margin: 0;
        color: #dbeafe;
        line-height: 1.8;
        font-size: 1rem;
        max-width: 44rem;
      }
    `
  ]
})
export class HomeComponent {}
