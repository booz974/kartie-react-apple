export function formatEventDate(dateInput: string | Date | null | undefined): string {
  if (!dateInput) return '';

  const date = new Date(dateInput);

  if (Number.isNaN(date.getTime())) {
    // Historic content also stores French dates and recurring schedules.
    return typeof dateInput === 'string' ? dateInput.trim() : '';
  }

  return date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatNewsDate(dateInput: string | null | undefined): string {
  if (!dateInput) return '';
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return dateInput.trim();
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
