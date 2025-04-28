// src/hooks/useGeneratedUri.js
import { useState, useEffect } from 'react';

export const useGeneratedUri = (templateId, userSubmissions, loading) => {
  const [generatedUri, setGeneratedUri] = useState("");

  useEffect(() => {
    if (!loading && userSubmissions && templateId) {
      const matchedSubmission = userSubmissions.find(
        (submission) => submission.templateId === templateId
      );

      if (matchedSubmission) {
        setGeneratedUri(matchedSubmission.customURI); // Update URI if found
      }
    }
  }, [loading, userSubmissions, templateId]);

  return { generatedUri, setGeneratedUri }; // Return generatedUri and setGeneratedUri
};
