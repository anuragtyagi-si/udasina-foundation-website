// Enquiry routes stay closed until the Foundation supplies a verified Web3Forms key.
// Set PUBLIC_WEB3FORMS_ACCESS_KEY at build time to open the form and upstream CTAs.
export const WEB3FORMS_PLACEHOLDER = 'REPLACE_WITH_WEB3FORMS_KEY';
export const accessKey: string = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() || WEB3FORMS_PLACEHOLDER;
export const enquiriesOpen = accessKey !== WEB3FORMS_PLACEHOLDER;

// hCaptcha activates only when a public site key is supplied at build time (PUBLIC_HCAPTCHA_SITE_KEY)
// and the form itself is open. No key is stored in the repository.
// The value MUST be Web3Forms' shared free-tier sitekey, 50b2fe65-b00b-4b9e-ad62-3ba471098be2:
// Web3Forms verifies the token server-side against its own hCaptcha account, so a sitekey from a
// custom hCaptcha account passes in the browser and then fails on submission.
export const hcaptchaSiteKey: string | null = import.meta.env.PUBLIC_HCAPTCHA_SITE_KEY?.trim() || null;
export const captchaEnabled = enquiriesOpen && hcaptchaSiteKey !== null;
// Cloudflare Web Analytics loads only when a site token is supplied (PUBLIC_CF_ANALYTICS_TOKEN).
const suppliedToken = import.meta.env.PUBLIC_CF_ANALYTICS_TOKEN?.trim() || '';
export const analyticsToken: string | null = /^[a-f0-9]{32}$/i.test(suppliedToken) ? suppliedToken : null;
// The Foundation's published enquiry address (PUBLIC_ENQUIRY_EMAIL). Never invented: the fallback line
// renders only when a verified address is supplied, and it renders whether or not the form is open.
const suppliedEmail = import.meta.env.PUBLIC_ENQUIRY_EMAIL?.trim() || '';
export const enquiryEmail: string | null = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(suppliedEmail) ? suppliedEmail : null;

// While enquiries are closed, supplied copy that solicits registration or contact is shown as passive status.
const closedWording: [string, string][] = [["register your interest in prospective internships, research training and opportunities to engage with the Foundation's interdisciplinary framework.","the Foundation intends to offer prospective internships, research training and opportunities to engage with its interdisciplinary framework."],["Explore ANANTA, register your interest in planned awareness programmes or enquire about participation in research activities, subject to applicable approvals and eligibility requirements.","ANANTA and planned awareness programmes are intended for the public, and participation in research activities would be subject to applicable approvals and eligibility requirements."],["register your interest in prospective volunteering activities associated with the Foundation's proposed ecological and societal missions.","prospective volunteering activities are planned in association with the Foundation's proposed ecological and societal missions."],["the Foundation welcomes dialogue around","the Foundation intends to open dialogue around"],["the Foundation welcomes discussions around","the Foundation intends to open discussions around"],["Practitioners are invited to contribute","The Foundation intends to invite practitioners to contribute"],["Udasina Foundation welcomes expressions of interest from","Udasina Foundation intends to welcome expressions of interest from"],["the Foundation invites dialogue around","the Foundation intends to invite dialogue around"]];
export const enquiryCopy = (text: string) => enquiriesOpen ? text : closedWording.reduce((t, [from, to]) => t.replace(from, to), text);

// Placeholder address. Until PUBLIC_ENQUIRY_EMAIL is set (mailbox receiving mail), Contact shows it as
// plain text labelled as a placeholder, never as a mailto link and never as a verified mailbox.
export const plannedEnquiryEmail = 'info@udasinafoundation.org';
export const placeholderEmailLabel = 'Placeholder — mailbox to be confirmed at launch';
