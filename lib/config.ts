// Settings read from the environment. Copy .env.example to .env.local to set them.

/** Public URL of the deployed site. Set NEXT_PUBLIC_SITE_URL once the domain is live. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * Where the contact form posts. Set NEXT_PUBLIC_FORM_ENDPOINT to a form service
 * or server function that emails the company inbox. It is visible in the
 * browser, so never put a password or secret key in it. Until it is set,
 * the form always shows its "not sent" message.
 */
export const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";
