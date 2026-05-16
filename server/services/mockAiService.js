const mockData = {
  "fallback": "I can connect you on WhatsApp for the most accurate answer.",
  "topics": [
    {
      "question": "Which services are available?",
      "answer": "Cleaning, plumbing, electrical repair, AC servicing, renovation, pest control, and general home repair."
    },
    {
      "question": "How do I request a quote?",
      "answer": "Share service type, location, urgency, job details, name, and phone. The team follows up on WhatsApp."
    },
    {
      "question": "Do you handle urgent jobs?",
      "answer": "Urgency is collected in the form so the team can prioritize the inquiry."
    },
    {
      "question": "Which locations are covered?",
      "answer": "FixMate Home Services is based in Dhaka, Bangladesh. Confirm exact area support on WhatsApp."
    },
    {
      "question": "Can I describe the problem first?",
      "answer": "Yes. The chatbot and contact form both collect job details before WhatsApp follow-up."
    }
  ],
  "quickTopics": [
    "service type",
    "customer location",
    "urgency",
    "job details",
    "quote process",
    "WhatsApp quote request"
  ]
};

export function getMockReply(message = '') {
  const normalized = message.toLowerCase();
  const match = mockData.topics.find(item => {
    const words = item.question.toLowerCase().split(/\W+/).filter(Boolean);
    return words.some(word => word.length > 3 && normalized.includes(word));
  });
  if (match) return match.answer;
  if (/whatsapp|phone|contact|book|quote|appointment|viewing/i.test(message)) {
    return 'Please share your details here or continue on WhatsApp for the fastest response.';
  }
  return mockData.fallback;
}
