// Enquiry types on Contact. `id` is the ?type= value other pages link with; `label` prefixes the email subject.
// Enquiry only: the site takes no payments, orders or donations.
export const enquiryTypes = [
 { id: 'Products', label: 'Products', text: "The Foundation's upcoming natural products. Enquiry only; the site has no cart or checkout." },
 { id: 'Conferences', label: 'Conferences', text: 'The Conference Series, the general Webinar Series and events.' },
 { id: 'Support', label: 'Support & Donations', text: 'Supporting the Foundation. Enquiry only; the site takes no payments.' },
 { id: 'Bio-Well', label: 'Bio-Well Energy Scan', text: 'The Energy Scan wellness experience. It is not a medical service.' },
 { id: 'General', label: 'General', text: 'Any other question for the Foundation.' },
] as const;
