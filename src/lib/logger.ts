
'use server';

/**
 * Logs button click data to a spreadsheet via a webhook.
 * @param buttonName - The name or identifier of the button that was clicked.
 * @param page - The page or screen where the button was clicked.
 */
export async function logButtonClick(buttonName: string, page: string) {
  const webhookUrl = process.env.SPREADSHEET_WEBHOOK_URL;

  if (!webhookUrl || webhookUrl === 'YOUR_URL_HERE') {
    console.log(
      `Webhook not configured. Skipping log for: ${buttonName} on ${page}`
    );
    return;
  }

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        timestamp: new Date().toISOString(),
        button: buttonName,
        page: page,
      }),
    });
  } catch (error) {
    console.error('Error logging to spreadsheet:', error);
  }
}
