export interface ContactDraft {
  name: string;
  email: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = "rod-contact-drafts";

/**
 * GitHub Pages cannot send email itself. Persisting a draft keeps the original
 * contact interaction responsive without pretending that a server received it.
 */
export function saveContactDraft(draft: ContactDraft): void {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const previous: ContactDraft[] = stored ? JSON.parse(stored) : [];
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([...previous, draft].slice(-20)),
    );
  } catch {
    // Storage can be disabled by the browser. The form still gives feedback.
  }
}
