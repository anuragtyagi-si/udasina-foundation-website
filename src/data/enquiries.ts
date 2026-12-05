// Enquiry routes stay closed until the Foundation supplies a verified Web3Forms key.
// Set PUBLIC_WEB3FORMS_ACCESS_KEY at build time to open the form and upstream CTAs.
export const WEB3FORMS_PLACEHOLDER = 'REPLACE_WITH_WEB3FORMS_KEY';
export const accessKey: string = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() || WEB3FORMS_PLACEHOLDER;
export const enquiriesOpen = accessKey !== WEB3FORMS_PLACEHOLDER;

// hCaptcha activates only when a public site key is supplied at build time (PUBLIC_HCAPTCHA_SITE_KEY)
// and the form itself is open. No key is stored in the repository.
export const hcaptchaSiteKey: string | null = import.meta.env.PUBLIC_HCAPTCHA_SITE_KEY?.trim() || null;
export const captchaEnabled = enquiriesOpen && hcaptchaSiteKey !== null;
// The Foundation's published enquiry address (PUBLIC_ENQUIRY_EMAIL). Never invented: the fallback line
// renders only when a verified address is supplied, and it renders whether or not the form is open.
const suppliedEmail = import.meta.env.PUBLIC_ENQUIRY_EMAIL?.trim() || '';
export const enquiryEmail: string | null = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(suppliedEmail) ? suppliedEmail : null;

// While enquiries are closed, supplied copy that solicits registration or contact is shown as passive status.
const closedWording: [string, string][] = [["register your interest in prospective internships, research training and opportunities to engage with the Foundation's interdisciplinary framework.","the Foundation intends to offer prospective internships, research training and opportunities to engage with its interdisciplinary framework. Internship enquiries are not open yet."],["Explore ANANTA, register your interest in planned awareness programmes or enquire about participation in research activities, subject to applicable approvals and eligibility requirements.","ANANTA and planned awareness programmes are intended for the public, and participation in research activities would be subject to applicable approvals and eligibility requirements. Registration is not open yet."],["register your interest in prospective volunteering activities associated with the Foundation's proposed ecological and societal missions.","prospective volunteering activities are planned in association with the Foundation's proposed ecological and societal missions. Volunteer registration is not open yet."],["the Foundation welcomes dialogue around","the Foundation intends to open dialogue around"],["the Foundation welcomes discussions around","the Foundation intends to open discussions around"],["Practitioners are invited to contribute","The Foundation intends to invite practitioners to contribute"],["Udasina Foundation welcomes expressions of interest from","Udasina Foundation intends to welcome expressions of interest from"],["the Foundation invites dialogue around","the Foundation intends to invite dialogue around"]];
export const enquiryCopy = (text: string) => enquiriesOpen ? text : closedWording.reduce((t, [from, to]) => t.replace(from, to), text);
