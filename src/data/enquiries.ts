// Enquiry routes stay closed until the Foundation supplies a verified Web3Forms key.
// Set PUBLIC_WEB3FORMS_ACCESS_KEY at build time to open the form and upstream CTAs.
export const WEB3FORMS_PLACEHOLDER = 'REPLACE_WITH_WEB3FORMS_KEY';
export const accessKey: string = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() || WEB3FORMS_PLACEHOLDER;
export const enquiriesOpen = accessKey !== WEB3FORMS_PLACEHOLDER;
