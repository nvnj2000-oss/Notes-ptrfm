import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Note {
  title: string;
  fileName: string;
  createdAt: string;
}

interface Section {
  id: number;
  name: string;
  expanded: boolean;
  noteTitle: string;
  noteFileName: string;
  noteFile?: File;
  notes: Note[];
}

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="page-card">
      <div class="notes-top">
        <div>
          <h1>Notes</h1>
          <p>Create your own sections and upload notes for each subject or category.</p>
        </div>

        <div class="section-create">
          <label class="input-group">
            <span>Create Section</span>
            <input
              [(ngModel)]="newSectionName"
              type="text"
              placeholder="Section name"
            />
          </label>
          <button type="button" (click)="addSection()">Add Section</button>
        </div>
      </div>

      <div class="section-controls" *ngIf="sections.length > 0">
        <button type="button" class="secondary" (click)="sortSections()">
          Sort Sections A-Z
        </button>
      </div>

      <div class="sections-grid" *ngIf="sections.length > 0; else emptyState">
        <article *ngFor="let section of sections" class="section-card">
          <div class="section-header">
            <div>
              <h2>{{ section.name }}</h2>
              <p>{{ section.notes.length }} notes</p>
            </div>

            <div class="section-buttons">
              <button type="button" class="ghost" (click)="toggleSection(section)">
                {{ section.expanded ? 'Collapse' : 'Expand' }}
              </button>
              <button type="button" class="ghost" (click)="sortNotes(section)">
                Sort Notes A-Z
              </button>
            </div>
          </div>

          <div class="section-body" *ngIf="section.expanded">
            <form class="note-form" (submit)="addNote(section, $event)">
              <div class="form-row">
                <label>
                  Title
                  <input
                    name="title"
                    [(ngModel)]="section.noteTitle"
                    type="text"
                    placeholder="Note title"
                    required
                  />
                </label>

                <label>
                  File
                  <input
                    name="file"
                    type="file"
                    (change)="setNoteFile(section, $event)"
                    required
                  />
                </label>
              </div>

              <button type="submit">Upload Note</button>
            </form>

            <ul class="notes-list" *ngIf="section.notes.length > 0">
              <li *ngFor="let note of section.notes" class="notes-item">
                <div>
                  <h3>{{ note.title }}</h3>
                  <span>{{ note.fileName }}</span>
                </div>
                <button type="button" (click)="downloadNote(note)">Download</button>
              </li>
            </ul>

            <p class="empty-note-state" *ngIf="section.notes.length === 0">
              No notes yet. Upload one to see it listed here.
            </p>
          </div>
        </article>
      </div>

      <ng-template #emptyState>
        <div class="empty-state">
          <p>No sections yet. Add a section to organize your notes.</p>
        </div>
      </ng-template>
    </section>
  `,
  styles: [
    `
      .page-card {
        max-width: 900px;
        margin: 2.5rem auto;
        padding: 2rem;
        border-radius: 1.75rem;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 30px 80px rgba(15, 23, 42, 0.24);
        backdrop-filter: blur(22px);
      }

      .notes-top {
        display: grid;
        gap: 1.5rem;
      }

      .notes-top h1 {
        margin: 0;
        font-size: clamp(2rem, 2.5vw, 2.8rem);
        font-weight: 700;
      }

      .notes-top p {
        margin: 0.5rem 0 0;
        color: #dbeafe;
        line-height: 1.8;
      }

      .section-create {
        display: grid;
        gap: 1rem;
        align-items: end;
        margin-top: 1.5rem;
      }

      .input-group {
        display: grid;
        gap: 0.5rem;
        font-weight: 600;
        color: #e2e8f0;
      }

      .input-group input {
        width: 100%;
        padding: 0.9rem 1rem;
        border-radius: 1rem;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(15, 23, 42, 0.65);
        color: #f8fafc;
        outline: none;
        transition: border-color 0.25s ease, box-shadow 0.25s ease;
      }

      .input-group input:focus {
        border-color: rgba(56, 189, 248, 0.7);
        box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.12);
      }

      .section-create button,
      .note-form button,
      .section-controls button {
        width: fit-content;
        padding: 0.9rem 1.5rem;
        border: none;
        border-radius: 999px;
        color: #ffffff;
        background: linear-gradient(135deg, #38bdf8 0%, #8b5cf6 100%);
        box-shadow: 0 18px 40px rgba(56, 189, 248, 0.24);
        cursor: pointer;
        transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
      }

      .section-create button:hover,
      .note-form button:hover,
      .section-controls button:hover {
        transform: translateY(-2px) scale(1.02);
        background: linear-gradient(135deg, #60a5fa 0%, #9d80ff 100%);
        box-shadow: 0 22px 44px rgba(56, 189, 248, 0.32);
      }

      .section-controls {
        margin: 1.75rem 0;
        display: flex;
        justify-content: flex-end;
      }

      .section-controls button {
        background: rgba(255, 255, 255, 0.12);
      }

      .sections-grid {
        display: grid;
        gap: 1.4rem;
        margin-top: 1rem;
      }

      .section-card {
        border-radius: 1.5rem;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(15, 23, 42, 0.55);
        box-shadow: 0 20px 50px rgba(15, 23, 42, 0.22);
        transition: transform 0.25s ease, box-shadow 0.25s ease;
        overflow: hidden;
      }

      .section-card:hover {
        transform: translateY(-3px);
        box-shadow: 0 26px 65px rgba(15, 23, 42, 0.28);
      }

      .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        padding: 1.4rem 1.6rem;
      }

      .section-header h2 {
        margin: 0;
        font-size: 1.4rem;
        font-weight: 700;
      }

      .section-header p {
        margin: 0.4rem 0 0;
        color: #cbd5e1;
      }

      .section-buttons {
        display: flex;
        gap: 0.75rem;
        flex-wrap: wrap;
      }

      .ghost {
        padding: 0.7rem 1rem;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.05);
        color: #e2e8f0;
        cursor: pointer;
      }

      .section-body {
        padding: 0 1.6rem 1.6rem;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
      }

      .note-form {
        display: grid;
        gap: 1rem;
        margin-top: 1rem;
      }

      .form-row {
        display: grid;
        gap: 1rem;
      }

      .note-form label {
        display: grid;
        gap: 0.45rem;
        color: #e2e8f0;
        font-weight: 600;
      }

      .note-form input[type='text'],
      .note-form input[type='file'] {
        width: 100%;
        padding: 0.9rem 1rem;
        border-radius: 1rem;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.08);
        color: #f8fafc;
      }

      .notes-list {
        list-style: none;
        padding: 0;
        margin: 1.5rem 0 0;
        display: grid;
        gap: 1rem;
      }

      .notes-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        padding: 1rem 1.2rem;
        border-radius: 1.2rem;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
      }

      .notes-item h3 {
        margin: 0 0 0.3rem 0;
        font-size: 1rem;
        font-weight: 700;
      }

      .notes-item span {
        color: #94a3b8;
      }

      .notes-item button {
        padding: 0.7rem 1rem;
        border: none;
        border-radius: 999px;
        background: rgba(56, 189, 248, 0.14);
        color: #ffffff;
        cursor: pointer;
      }

      .empty-state,
      .empty-note-state {
        margin: 1.5rem 0 0;
        color: #cbd5e1;
        font-size: 0.97rem;
      }

      @media (max-width: 720px) {
        .section-header,
        .section-body,
        .notes-top {
          padding-left: 1rem;
          padding-right: 1rem;
        }

        .section-header {
          flex-direction: column;
          align-items: stretch;
        }

        .section-buttons {
          justify-content: flex-start;
        }

        .form-row {
          gap: 0.9rem;
        }
      }
    `
  ]
})
export class NotesComponent {
  newSectionName = '';
  sections: Section[] = [];
  private nextSectionId = 1;

  addSection() {
    const sectionName = this.newSectionName.trim();
    if (!sectionName) return;

    this.sections.push({
      id: this.nextSectionId++,
      name: sectionName,
      expanded: true,
      noteTitle: '',
      noteFileName: '',
      notes: []
    });

    this.newSectionName = '';
  }

  toggleSection(section: Section) {
    section.expanded = !section.expanded;
  }

  sortSections() {
    this.sections = [...this.sections].sort((a, b) => a.name.localeCompare(b.name));
  }

  sortNotes(section: Section) {
    section.notes = [...section.notes].sort((a, b) => a.title.localeCompare(b.title));
  }

  setNoteFile(section: Section, event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      section.noteFile = file;
      section.noteFileName = file.name;
    }
  }

  addNote(section: Section, event: Event) {
    event.preventDefault();

    const title = section.noteTitle.trim();
    const fileName = section.noteFileName.trim();
    if (!title || !fileName) return;

    section.notes.push({
      title,
      fileName,
      createdAt: new Date().toISOString()
    });

    section.noteTitle = '';
    section.noteFileName = '';
    section.noteFile = undefined;

    const form = event.target as HTMLFormElement;
    form.reset();
  }

  downloadNote(note: Note) {
    console.log('Download note:', note);
  }
}
