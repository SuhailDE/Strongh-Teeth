/**
 * Google Sheets Data Submission Configuration
 * ---------------------------------------------------------------------------
 * Set VITE_GOOGLE_SHEETS_WEB_APP_URL in your environment or paste your
 * deployed Google Apps Script Web App URL below.
 *
 * Example Google Apps Script (Code.gs) to deploy as a Web App (Anyone):
 *
 *   function doPost(e) {
 *     var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
 *     var data = JSON.parse(e.postData.contents);
 *     sheet.appendRow([
 *       data.submittedAt || new Date().toISOString(),
 *       data.formType || 'Appointment',
 *       data.name || '',
 *       data.phone || '',
 *       data.email || '',
 *       data.dentist || '',
 *       data.treatment || '',
 *       data.date || '',
 *       data.time || '',
 *       data.appointmentType || '',
 *       data.message || ''
 *     ]);
 *     return ContentService
 *       .createTextOutput(JSON.stringify({ status: 'success' }))
 *       .setMimeType(ContentService.MimeType.JSON);
 *   }
 */
export const GOOGLE_SHEETS_WEB_APP_URL: string =
  import.meta.env.VITE_GOOGLE_SHEETS_WEB_APP_URL || '';

export interface AppointmentSubmissionPayload {
  formType: 'Appointment';
  name: string;
  phone: string;
  email: string;
  dentist: string;
  treatment: string;
  date: string;
  time: string;
  appointmentType: 'In-Clinic Visit' | 'Video Consultation';
  message: string;
  submittedAt: string;
}

export interface ContactSubmissionPayload {
  formType: 'Contact';
  name: string;
  email: string;
  phone: string;
  message: string;
  submittedAt: string;
}

export type SheetSubmissionPayload =
  | AppointmentSubmissionPayload
  | ContactSubmissionPayload;

export interface SheetSubmissionResult {
  ok: boolean;
  mode: 'live' | 'preview';
  message: string;
}

export async function submitToGoogleSheets(
  payload: SheetSubmissionPayload
): Promise<SheetSubmissionResult> {
  const endpoint = GOOGLE_SHEETS_WEB_APP_URL.trim();

  if (!endpoint) {
    // Graceful preview persistence when GOOGLE_SHEETS_WEB_APP_URL is not yet set
    await new Promise((resolve) => setTimeout(resolve, 650));
    try {
      const key = 'toothmate_submissions';
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      existing.unshift(payload);
      localStorage.setItem(key, JSON.stringify(existing.slice(0, 25)));
    } catch {
      // Ignore storage quota issues in restricted browsers
    }
    return {
      ok: true,
      mode: 'preview',
      message: 'Submission saved and ready for Google Sheets sync.',
    };
  }

  // Google Apps Script Web Apps accept text/plain without triggering CORS preflight issues
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Submission failed with status ${response.status}`);
  }

  return {
    ok: true,
    mode: 'live',
    message: 'Submitted to ToothMate care desk.',
  };
}
