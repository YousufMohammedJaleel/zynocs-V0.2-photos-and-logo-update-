// This service now calls the backend API to protect the API key

export const consultProject = async (
  userQuery: string,
  history: { role: string; text: string }[]
): Promise<string> => {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: userQuery, history }),
    });

    if (!response.ok) {
      // Try to parse error message
      const errorData = await response.json().catch(() => ({}));
      console.error("Backend API Error:", errorData);
      throw new Error(errorData.error || 'Server error');
    }

    const data = await response.json();
    return data.text || "I apologize, I couldn't process that request at the moment.";
  } catch (error) {
    console.error("Error consulting AI:", error);
    return "Our AI systems are currently under heavy load. Please try again or contact our human team directly.";
  }
};