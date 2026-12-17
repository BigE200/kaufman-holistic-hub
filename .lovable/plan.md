# Professional Email, Account Access and Remaining Trust Wording

## Recommendation

Use `DrErickKaufman@gmail.com` as a secure Google sign-in, not automatically as Dr. Kaufman's public professional contact address. A Gmail address can be used with an eligible Google Workspace Business edition, but the address alone does not establish that Workspace is configured. Google states that verifying a domain in such an account enables a custom-domain email address while retaining existing mail.

For public professional communication, prefer a domain-verified address such as `erick@drerickkaufman.com` or `hello@drerickkaufman.com`. Keep the website contact form as the primary public contact route. Do not publish the Gmail address in site copy, metadata or structured data without Dr. Kaufman's approval.

## One step at a time

### 1. Protect and reuse the Google account
- Turn on 2-Step Verification and preferably a passkey.
- Add the Gmail account to existing Google Search Console properties through Users and permissions. Keep the existing verified ownership and DNS verification rather than starting over.
- Use YouTube channel permissions for other collaborators; never share passwords.
- Do not change the connected Search Console integration until the new account has the required access.

### 2. Establish a branded mailbox
- Choose the exact public mailbox before creating it.
- Verify `drerickkaufman.com` for the eligible Workspace account and create the mailbox.
- Configure MX, SPF, DKIM and DMARC in Cloudflare. Include every legitimate sender, including HubSpot and any website notification service.
- Start DMARC with reporting, inspect authentication results, and tighten enforcement only after legitimate mail passes.
- Test sending, receiving, reply-to behavior and contact-form/lead notifications before publishing the address anywhere.

### 3. Resolve the remaining security wording conservatively
- Replace unverified promotional uses of "secure telehealth" and "secure Fullscript" on this site with neutral "telehealth" and "Fullscript dispensary" wording.
- Reinstate a specific security claim only when current vendor documentation or another reliable source supports that exact claim.
- Revise the Privacy Policy's generic "Data Security Measures" list to describe only practices actually in place; do not promise security, compliance, monitoring, training or incident-response procedures that have not been verified.
- Have qualified counsel review the final Privacy Policy. A technical review cannot establish legal compliance.

### 4. Verify before publication
- Search the whole site for the removed security claims and confirm no new email address appears unintentionally.
- Check the affected pages in preview and keep everything unpublished for Dr. Kaufman's review.
- After any future DNS changes, confirm that website resolution, Search Console verification and existing email delivery still work.

## Sources
- [Google Workspace: verify a domain to unlock custom email](https://support.google.com/a/answer/15627411?hl=en)
- [Google Workspace: SPF, DKIM and DMARC authentication](https://support.google.com/a/answer/10583557?hl=en)
- [Google Search Console: owners, users and permissions](https://support.google.com/webmasters/answer/7687615?hl=en)
- [YouTube: channel permissions without sharing a password](https://support.google.com/youtube/answer/9481328?hl=en)
