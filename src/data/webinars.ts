// Webinars are listed only from details the Foundation supplies. Never invent a topic, date or speaker.
// To publish: add one record per session below; the page, the Home section and the structured data follow.
export interface Webinar {
  title: string;
  date: string; // As it should be displayed, e.g. "14 March 2027, 6 pm IST".
  speaker: string;
  summary?: string;
  url?: string; // Registration or recording link.
}
export const webinars: Webinar[] = [];
