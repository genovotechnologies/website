// The lab also works under the main site's /research route before DNS cutover.
export const labHost = window.location.hostname === 'research.genovotech.com';
export const researchPath = labHost ? '/' : '/research';
export const companyPath = (path: string) => (labHost ? 'https://www.genovotech.com' + path : path);
