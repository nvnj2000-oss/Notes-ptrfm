import { Component } from '@angular/core';

@Component({
  selector: 'app-upload',
  standalone: true,
  template: `
    <section class="page-card">
      <h1>Upload Notes</h1>
      <p>Fill in the note details and upload a file to share it with your study group.</p>

      <form class="upload-form" (submit)="submit($event)" novalidate>
        <label>
          Title
          <input name="title" type="text" placeholder="Note title" required />
        </label>

        <label>
          Subject
          <input name="subject" type="text" placeholder="Subject or class" required />
        </label>

        <label>
          File
          <input name="file" type="file" required />
        </label>

        <button type="submit">Submit</button>
      </form>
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
      }

      h1 {
        margin: 0 0 0.5rem 0;
        font-size: clamp(1.85rem, 2.2vw, 2.4rem);
        font-weight: 700;
      }

      p {
        margin: 0 0 1.75rem 0;
        color: #dbeafe;
        line-height: 1.75;
      }

      .upload-form {
        display: grid;
        gap: 1.1rem;
      }

      label {
        display: grid;
        gap: 0.55rem;
        color: #e2e8f0;
        font-weight: 600;
      }

      input[type='text'],
      input[type='file'] {
        width: 100%;
        padding: 0.95rem 1rem;
        border-radius: 1rem;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(15, 23, 42, 0.65);
        color: #f8fafc;
        outline: none;
        transition: border-color 0.25s ease, box-shadow 0.25s ease;
      }

      input[type='text']:focus,
      input[type='file']:focus {
        border-color: rgba(56, 189, 248, 0.65);
        box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.12);
      }

      button {
        width: fit-content;
        padding: 0.85rem 1.4rem;
        border: none;
        border-radius: 999px;
        color: #ffffff;
        background: linear-gradient(135deg, #38bdf8 0%, #8b5cf6 100%);
        box-shadow: 0 18px 40px rgba(56, 189, 248, 0.24);
        cursor: pointer;
        transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
      }

      button:hover {
        transform: translateY(-2px) scale(1.02);
        background: linear-gradient(135deg, #60a5fa 0%, #9d80ff 100%);
        box-shadow: 0 22px 44px rgba(56, 189, 248, 0.32);
      }
    `
  ]
})
export class UploadComponent {
  submit(event: Event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);
    const title = formData.get('title');
    const subject = formData.get('subject');
    const file = formData.get('file');

    console.log({
      title,
      subject,
      file
    });
  }
}
