// Initial Mock Dataset for TaskPulse AI

export const initialUser = {
  id: "usr_001",
  name: "Sundar Rajan",
  email: "sundar@example.com",
  phone: "+91 98765 43210",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
  role: "Computer Science Student & Developer",
  
  // Daily Fixed Routine (Referenced by AI Schedule Generator)
  routine: {
    wakeUpTime: "06:30",
    collegeHours: "09:00 - 16:00",
    lunchTime: "13:00 - 14:00",
    playTime: "17:30 - 19:00",
    bedTime: "23:00"
  },

  // Productivity Insights Tree Metrics
  bestFocusTime: "09:00 AM - 11:30 AM",
  avgFocusDuration: "50 Minutes",
  taskCompletionRate: "84.5%",
  mostProductiveDay: "Wednesday",
  mostProductiveCategory: "Study / Technical"
};

function getDateOffset(daysOffset) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split('T')[0];
}

export const initialTasks = [
  // Today's Tasks
  {
    id: "t-1",
    title: "DBMS Revision & Indexing Practice",
    category: "Study",
    date: getDateOffset(0), // Today
    startTime: "10:00",
    durationMins: 90,
    completed: false,
    priority: "High",
    deadline: "Tomorrow at 09:00 AM",
    description: "Review B+ Trees, query optimization, and normalization."
  },
  {
    id: "t-2",
    title: "Creative Drawing & Sketching Break",
    category: "Hobby",
    date: getDateOffset(0),
    startTime: "12:00",
    durationMins: 45,
    completed: true,
    priority: "Medium",
    deadline: "Today 01:00 PM",
    description: "Relaxing digital art session."
  },
  {
    id: "t-3",
    title: "Front-End Architecture Review",
    category: "Work",
    date: getDateOffset(0),
    startTime: "14:30",
    durationMins: 60,
    completed: false,
    priority: "High",
    deadline: "Today 03:30 PM",
    description: "Component blueprint alignment."
  },
  
  // Historical Tasks
  {
    id: "hist-1",
    title: "Operating Systems Memory Management Lab",
    category: "Study",
    date: getDateOffset(-5),
    startTime: "09:30",
    durationMins: 120,
    completed: true,
    priority: "High",
    deadline: "Completed on Time",
    description: "Paging & Segmentation implementation."
  },
  {
    id: "hist-2",
    title: "Project Architecture Discussion",
    category: "Work",
    date: getDateOffset(-5),
    startTime: "14:00",
    durationMins: 60,
    completed: true,
    priority: "High",
    deadline: "Completed on Time",
    description: "Initial database ER diagram alignment."
  }
];

export const aiPrompts = [
  "How can I improve my DBMS study focus?",
  "Recommend an optimal afternoon break schedule.",
  "How to handle 3 high-priority tasks before deadline?",
  "Suggest a 2-hour deep work strategy for coding."
];
