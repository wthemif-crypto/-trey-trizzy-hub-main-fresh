# Trey Trizzy Email Marketing Setup

Before sending any live fan campaign, complete this checklist:

1. Verify the sending domain inside your email provider dashboard.
2. Publish SPF for `treytrizzy.com`.
3. Publish DKIM for `treytrizzy.com`.
4. Publish DMARC for `treytrizzy.com`.
5. Confirm that `contact@treytrizzy.com` is a working mailbox that can receive replies.
6. Set `EMAIL_PROVIDER_API_KEY`, `EMAIL_FROM_NAME`, `EMAIL_FROM_ADDRESS`, `EMAIL_REPLY_TO`, and `SITE_URL`.
7. Set `EMAIL_PHYSICAL_ADDRESS` or provide a physical mailing address in the campaign draft before sending.
8. Keep the unsubscribe footer enabled on every campaign.
9. Send a test email to `contact@treytrizzy.com` and verify desktop + mobile rendering.
10. Only send live campaigns after the draft, preview, test, and confirmation steps are complete.

Operational notes:

- Marketing emails are only sent to subscribers with `status = subscribed` and `marketing_consent = true`.
- Unsubscribed, bounced, and complained contacts are excluded from campaign sends.
- The unsubscribe page is `GET /unsubscribe?token=...`.
- If you want automatic bounced/complained suppression from the provider, add provider webhooks next.
