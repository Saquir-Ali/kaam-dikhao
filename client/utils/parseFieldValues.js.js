// utils/parseUserSubmission.js

export function getParsedSubmissionFieldValues(user, templateId) {
  if (!user?.templateSubmissions || !templateId) return {};

  const submission = user.templateSubmissions.find(
    (s) => s.templateId === templateId
  );

  if (!submission || !submission.fieldValues) return {};

  const rawValues = submission.fieldValues;
  const parsedValues = { ...rawValues };

  const fieldsToParse = ['skills', 'projects', 'experience', 'social'];

  for (const key of fieldsToParse) {
    try {
      if (typeof parsedValues[key] === 'string' && /^[\[\{]/.test(parsedValues[key].trim())) {
        parsedValues[key] = JSON.parse(parsedValues[key]);
      }
    } catch (err) {
      console.warn(`Failed to parse field "${key}"`, err.message);
    }
  }

  return parsedValues;
}

export function parseSubmissionFieldValues(submissions, templateId) {
  const matched = submissions.find(
    (submission) => submission.templateId === templateId
  );

  if (!matched) return null;

  const parsedValues = {};
  const rawValues = matched.fieldValues;

  for (const [key, value] of Object.entries(rawValues)) {
    if (typeof value === "string" && /^[\[\{]/.test(value.trim())) {
      try {
        parsedValues[key] = JSON.parse(value);
      } catch (err) {
        console.warn(`Failed to parse field "${key}" as JSON:`, err.message);
        parsedValues[key] = value;
      }
    } else {
      parsedValues[key] = value;
    }
  }

  return parsedValues;
}
