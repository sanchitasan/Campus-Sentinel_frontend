export const MOCK_USER = {
  user: {
    full_name: "Demo User",
    email: "demo@example.com",
  },
  tokens: {
    access: "demo-access-token",
    refresh: "demo-refresh-token",
  }
};

export const MOCK_ENTITIES = [
  { entity_id: "E001", name: "John Doe", role: "Student", department: "Computer Science" },
  { entity_id: "E002", name: "Jane Smith", role: "Faculty", department: "Mathematics" },
  { entity_id: "E003", name: "Bob Johnson", role: "Staff", department: "Security" },
  { entity_id: "E004", name: "Alice Brown", role: "Student", department: "Physics" },
  { entity_id: "E005", name: "Charlie Davis", role: "Student", department: "Chemistry" },
];

export const MOCK_ALERTS = {
  count: 3,
  alerts: [
    {
      alert_type: "Crowd",
      severity: 2,
      message: "High crowd density detected at Main Gate.",
      details: { location: "Main Gate", current_count: 50, max_capacity: 40 },
      recommendation: "Redirect traffic to North Gate."
    },
    {
      alert_type: "Unrecognized",
      severity: 3,
      message: "Unrecognized person detected in restricted area.",
      details: { location: "Server Room", timestamp: new Date().toISOString() },
      recommendation: "Dispatch security personnel."
    },
    {
      alert_type: "Missing",
      severity: 1,
      message: "Student E001 reported missing from last known location.",
      details: { entity_id: "E001", name: "John Doe", location: "Library" },
      recommendation: "Check CCTV footage near Library."
    }
  ]
};

export const MOCK_CHAT_RESPONSES: Record<string, string> = {
  "hello": "Hello! I am A.R.I.A, your Campus Sentinel assistant. How can I help you today?",
  "status": "All systems are operational. No critical alerts at the moment.",
  "alerts": "There are currently 3 active alerts: a crowd at Main Gate, an unrecognized person in the Server Room, and a missing student report.",
  "default": "I'm sorry, I don't have information on that specifically. Please contact campus security for further assistance."
};

export const MOCK_FORECAST = [
  { timestamp: "2024-05-20T10:00:00Z", predicted_count: 25 },
  { timestamp: "2024-05-20T11:00:00Z", predicted_count: 45 },
  { timestamp: "2024-05-20T12:00:00Z", predicted_count: 80 },
  { timestamp: "2024-05-20T13:00:00Z", predicted_count: 60 },
];
