const FORM_SUBMIT_EMAIL = 'adhikarihotelulb@gmail.com';
const FORM_SUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${FORM_SUBMIT_EMAIL}`;

export async function submitToFormSubmit(data, subject) {
  const response = await fetch(FORM_SUBMIT_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      ...data,
      _subject: subject,
      _template: 'table'
    })
  });

  const result = await response.json().catch(() => null);

  if (!response.ok || !result?.success) {
    throw new Error(result?.message || 'Unable to send form right now.');
  }

  return result;
}
