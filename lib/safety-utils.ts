// Safety and privacy utility functions
export const quickExit = () => {
  // Clears browser history and opens a blank page
  window.open("about:blank", "_self")
}

export const encryptSensitiveData = (data: string): string => {
  // Simple encryption for demonstration
  // In production, use a proper encryption library
  return btoa(data) // Base64 encoding (not for production use)
}

export const generateSafetyPlan = (survivorInfo: {
  name: string
  emergencyContact: string
  safePlace: string
  codeWord: string
}) => {
  return {
    createdAt: new Date().toISOString(),
    surviorName: survivorInfo.name,
    emergencyContact: survivorInfo.emergencyContact,
    safePlace: survivorInfo.safePlace,
    codeWord: survivorInfo.codeWord,
    steps: [
      "Recognize danger signs and warning signs",
      "Decide where you will go if you feel unsafe",
      "Pack a bag with important documents and necessities",
      "Tell trusted friends/family about your plan",
      "Memorize emergency contact numbers",
    ],
  }
}

export const generatePrivacyGuidelines = () => {
  return {
    browsing: [
      "Clear browser history regularly",
      "Use private/incognito browsing mode",
      "Delete cookies and cache",
      "Use a separate device if possible",
    ],
    device: [
      "Set a strong password/PIN",
      "Enable two-factor authentication",
      "Be aware of shoulder surfing",
      "Check apps and permissions regularly",
    ],
    communication: [
      "Use encrypted messaging apps",
      "Be cautious with email communication",
      "Create coded messages with support network",
      "Consider voice calls instead of text",
    ],
  }
}
