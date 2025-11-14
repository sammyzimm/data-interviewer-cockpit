// Interview Dashboard Data
// Generated: 2025-11-14 13:39:41
// Analysis Period: November 2025

// =============================================================================
// VIEW 1: Eligible But Not Trained
// =============================================================================
const eligibleNotTrained = [
  {
    "name": "Adi Matheswaran",
    "title": "Staff Data Engineer",
    "subdiscipline": "Data Engineering",
    "tenure_years": 3.46,
    "track": "Crafter",
    "is_manager": false,
    "is_c7_plus": true
  },
  {
    "name": "Austin Clooney",
    "title": "Staff Data Engineer, Analytics Engineering",
    "subdiscipline": "Data Engineering",
    "tenure_years": 3.94,
    "track": "Crafter",
    "is_manager": false,
    "is_c7_plus": true
  },
  {
    "name": "Derek Pyne",
    "title": "Staff Data Engineer",
    "subdiscipline": "Data Engineering",
    "tenure_years": 6.8,
    "track": "Crafter",
    "is_manager": false,
    "is_c7_plus": true
  },
  {
    "name": "Judah Okwuobi",
    "title": "Staff Data Engineer",
    "subdiscipline": "Data Engineering",
    "tenure_years": 4.84,
    "track": "Crafter",
    "is_manager": false,
    "is_c7_plus": true
  },
  {
    "name": "Justin Pauley",
    "title": "Staff Data Engineer",
    "subdiscipline": "Data Engineering",
    "tenure_years": 11.61,
    "track": "Crafter",
    "is_manager": false,
    "is_c7_plus": true
  },
  {
    "name": "Mohammed Zahed",
    "title": "Staff Data Engineer",
    "subdiscipline": "Data Engineering",
    "tenure_years": 0.4,
    "track": "Crafter",
    "is_manager": false,
    "is_c7_plus": true
  },
  {
    "name": "Sean Kelly",
    "title": "Staff Data Engineer",
    "subdiscipline": "Data Engineering",
    "tenure_years": 3.58,
    "track": "Crafter",
    "is_manager": false,
    "is_c7_plus": true
  },
  {
    "name": "Yazad Khambata",
    "title": "Senior Staff Data Engineer",
    "subdiscipline": "Data Engineering",
    "tenure_years": 0.4,
    "track": "Crafter",
    "is_manager": false,
    "is_c7_plus": true
  },
  {
    "name": "Ali Haidar",
    "title": "Manager, Data Insights",
    "subdiscipline": "Management - Data Insights",
    "tenure_years": 6.72,
    "track": "Manager",
    "is_manager": true,
    "is_c7_plus": false
  },
  {
    "name": "Andy Robinson",
    "title": "Manager, Data Insights",
    "subdiscipline": "Management - Data Insights",
    "tenure_years": 5.51,
    "track": "Manager",
    "is_manager": true,
    "is_c7_plus": false
  },
  {
    "name": "Dan Wolinsky",
    "title": "Manager, Data Insights",
    "subdiscipline": "Management - Data Insights",
    "tenure_years": 0.03,
    "track": "Manager",
    "is_manager": true,
    "is_c7_plus": false
  },
  {
    "name": "Daniel McConologue",
    "title": "Manager, Data Insights",
    "subdiscipline": "Management - Data Insights",
    "tenure_years": 0.03,
    "track": "Manager",
    "is_manager": true,
    "is_c7_plus": false
  },
  {
    "name": "Michael Dunn",
    "title": "Manager, Data Insights, Shopify Foundations",
    "subdiscipline": "Management - Data Insights",
    "tenure_years": 0.95,
    "track": "Manager",
    "is_manager": true,
    "is_c7_plus": false
  },
  {
    "name": "Mustafa Ak",
    "title": "Manager, Data Science",
    "subdiscipline": "Management - Data Insights",
    "tenure_years": 0.49,
    "track": "Manager",
    "is_manager": true,
    "is_c7_plus": false
  },
  {
    "name": "Nell Thomas",
    "title": "VP, Data",
    "subdiscipline": "Management - Data Insights",
    "tenure_years": 2.95,
    "track": "Manager",
    "is_manager": true,
    "is_c7_plus": false
  },
  {
    "name": "Rafael Schulman",
    "title": "Manager, Data Insights, Shop App",
    "subdiscipline": "Management - Data Insights",
    "tenure_years": 4.13,
    "track": "Manager",
    "is_manager": true,
    "is_c7_plus": false
  },
  {
    "name": "Viswanath VK",
    "title": "Manager, Data Insights",
    "subdiscipline": "Management - Data Insights",
    "tenure_years": 0.07,
    "track": "Manager",
    "is_manager": true,
    "is_c7_plus": false
  },
  {
    "name": "Yash Kandyala",
    "title": "Manager, Data Insights",
    "subdiscipline": "Management - Data Insights",
    "tenure_years": 0.15,
    "track": "Manager",
    "is_manager": true,
    "is_c7_plus": false
  },
  {
    "name": "Youxin Li",
    "title": "Manager, Data Insights, Core",
    "subdiscipline": "Management - Data Insights",
    "tenure_years": 4.09,
    "track": "Manager",
    "is_manager": true,
    "is_c7_plus": false
  },
  {
    "name": "Daniel O\u2019Keeffe",
    "title": "Staff Product Data Scientist",
    "subdiscipline": "Product Data Science",
    "tenure_years": 3.85,
    "track": "Crafter",
    "is_manager": false,
    "is_c7_plus": true
  },
  {
    "name": "Thomas Brown",
    "title": "Staff Product Data Scientist",
    "subdiscipline": "Product Data Science",
    "tenure_years": 3.58,
    "track": "Crafter",
    "is_manager": false,
    "is_c7_plus": true
  },
  {
    "name": "Thomas Orgler",
    "title": "Staff Product Data Scientist",
    "subdiscipline": "Product Data Science",
    "tenure_years": 0.26,
    "track": "Crafter",
    "is_manager": false,
    "is_c7_plus": true
  }
];

// =============================================================================
// VIEW 2: Interviewers with 0 Limits for 60+ Days
// (Replaces old "paused" logic as of Nov 14, 2025)
// =============================================================================
const pausedInterviewers = [];

// =============================================================================
// VIEW 3: Interview Activity (for leaderboard)
// =============================================================================
const interviewActivity = [
  {
    "interviewer": "Jonathan Faerman",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-17T14:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Ali Safari",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-03T14:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Jonathan Hsiao",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-07T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Iyad Al Aqel",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-06T18:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Yash Dannamaneni",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-06T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Sheri Nguyen",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-19T18:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Marisa Sievers",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-19T18:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Josh Kraut",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-01T17:00:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Jan Uphoff",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-14T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Weiyi Yin",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-02T21:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Sebastien Gregoire",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-18T17:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Joir-dan Gumbs",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-13T23:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Sheri Nguyen",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-15T17:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Taher Elsheikh",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-15T17:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Matthew Warshauer",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-08T15:00:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Weiyi Yin",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-22T22:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Nick Judson",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-07T23:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Youssef Ahres",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-07T23:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Paul Stubley",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-21T18:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Danica Denis",
    "interview_type": "Data Interpretation",
    "start_time": "2025-11-14T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Mike Brannan",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-17T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Pamela Wu",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-13T15:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Spencer Bonar",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-19T22:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Mike Ciniello",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-21T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Qufei Chen",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-06T21:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Scott McNeil",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-17T19:00:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Spencer Bonar",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-30T15:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Adomas Budrys",
    "interview_type": "Team Placement",
    "start_time": "2025-11-14T14:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Keerthan Vantakala",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-05T23:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Dirk Beese",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-17T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Robert Keyes",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-17T19:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Chris Campbell",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-27T18:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Kamal Jazar",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-03T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Annelise Lynch",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-31T15:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Adam Mizzi",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-03T18:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Anne Branchut",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-03T18:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Iyad Al Aqel",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-07T18:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Patrick Whelan",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-17T17:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Jon Hamburg",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-20T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Tanner Kulbashian",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-14T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Bo Bi",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-14T17:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Kyle Marshall",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-07T16:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Jonathan Hsiao",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-20T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Matthew Warshauer",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-03T20:30:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Anne Branchut",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-10T20:30:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Shanelle Mullin",
    "interview_type": "Team Placement",
    "start_time": "2025-10-17T18:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Andrew Droll",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-05T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Steven Wu",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-19T18:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Ali Safari",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-10T14:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Kyle Marshall",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-02T17:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Henrique Aveiro",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-06T18:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Pamela Wu",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-19T21:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Taryn Govey",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-01T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Jared Eccles",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-23T18:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Kamal Jazar",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-24T15:15:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Auggie Fisher",
    "interview_type": "Leadership Journey",
    "start_time": "2025-11-17T15:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Ross Diener",
    "interview_type": "Leadership Journey",
    "start_time": "2025-11-17T15:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Jan Uphoff",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-21T13:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Kia Dalili",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-14T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Yash Dannamaneni",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-02T18:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Iyad Al Aqel",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-22T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Hui Lin",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-27T23:15:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Vrishti Dutta",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-17T14:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Yash Dannamaneni",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-15T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Yash Dannamaneni",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-17T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Patrick Whelan",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-24T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Auggie Fisher",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-03T16:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Edward Lau",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-06T19:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Cassio Penachin",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-03T14:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Cameron Finnell",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-13T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Nick Judson",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-24T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Pamela Wu",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-07T18:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Josh Kraut",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-04T23:30:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Qufei Chen",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-27T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Greg Clarke",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-28T19:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Edward Lau",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-06T13:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "David Bendet",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-07T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Matteo Tomassetti",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-14T17:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Ali Safari",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-14T17:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Thomas Massinger",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-17T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Eyal Klein",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-06T18:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Brina Seidel",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-17T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Iyad Al Aqel",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-27T13:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Jiawei Li",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-09T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Jared Eccles",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-13T19:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Tyler Copple",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-21T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Danielle Harris",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-10T19:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Sebastien Gregoire",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-10T19:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Auggie Fisher",
    "interview_type": "Leadership Journey",
    "start_time": "2025-11-18T17:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Andrew Droll",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-14T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Shahab Akmal",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-31T20:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Vincent Chio",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-20T13:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Chris Campbell",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-30T13:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Kyle Marshall",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-14T16:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Anya Gongora",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-29T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Edward Lau",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-28T17:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Steven Wu",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-12T19:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Vincent Chio",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-16T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Yash Dannamaneni",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-20T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Andrew Droll",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-24T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Matt Tetkoskie",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-03T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Nick Judson",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-24T21:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Thomas Massinger",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-20T15:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Jared Eccles",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-06T13:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Matthew Warshauer",
    "interview_type": "Leadership Journey",
    "start_time": "2025-10-28T19:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Paul Stubley",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-14T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Dan Cohen",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-01T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Ali Safari",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-31T14:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Greg Clarke",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-03T17:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Desmond Hui",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-19T19:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Jan Uphoff",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-24T14:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Taryn Govey",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-19T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Levi Bowles",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-13T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Amy Gordon",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-10T19:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Justin Parrella",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-23T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Brina Seidel",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-14T19:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Yash Shah",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-14T20:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Pamela Wu",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-14T20:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Chris Campbell",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-02T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Spencer Bonar",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-01T21:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "D VL",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-10T20:45:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Daniel O'Keeffe",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-14T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Adolfo Rodriguez",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-13T18:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Cristobal Aguirre",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-13T18:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Sebastien Gregoire",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-04T16:30:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Tom Reimer",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-07T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Kristo Krugger",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-19T21:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Henrique Aveiro",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-07T17:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Jung Minella",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-20T19:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Pamela Wu",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-14T19:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Lin Taylor",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-10T14:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Kee Dong",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-29T17:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Ravin Lathigra",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-29T17:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Kia Dalili",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-24T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Levi Bowles",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-07T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Iyad Al Aqel",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-30T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Kamal Jazar",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-14T21:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Auggie Fisher",
    "interview_type": "Leadership Journey",
    "start_time": "2025-11-12T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Min Yi",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-10T16:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Edward Lau",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-09T18:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Amy Gordon",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-18T18:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Alexandre Sauv\u00e9",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-10T19:30:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Kamal Jazar",
    "interview_type": "Team Placement",
    "start_time": "2025-10-01T14:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Shanelle Mullin",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-08T18:15:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Anne Branchut",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-08T18:15:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Pamela Wu",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-02T20:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Thomas Massinger",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-28T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Anne Branchut",
    "interview_type": "Team Placement",
    "start_time": "2025-10-03T13:45:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Hui Lin",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-06T16:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Kia Dalili",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-17T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Mike Ciniello",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-17T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Justin Parrella",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-12T20:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Eric Fung",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-05T16:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Cameron Finnell",
    "interview_type": "Data Interpretation",
    "start_time": "2025-11-07T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Andrew Plassard",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-07T17:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Andrew Droll",
    "interview_type": "Pair Programming",
    "start_time": "2025-12-03T20:00:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Marc-Olivier Arsenault",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-12T16:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Dan Cohen",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-13T00:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Tyler Copple",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-10T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Fizza Ahmad Sheikh",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-10T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Cameron Finnell",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-05T21:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Edward Lau",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-03T18:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "D VL",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-23T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Qufei Chen",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-15T13:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Patrick Whelan",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-03T14:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Mike Ciniello",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-20T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Navita Mittal",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-20T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Keerthan Vantakala",
    "interview_type": "Team Placement",
    "start_time": "2025-10-07T18:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Jonathan Faerman",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-05T15:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Danica Denis",
    "interview_type": "Data Interpretation",
    "start_time": "2025-11-24T17:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Ian Robertson",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-14T17:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Dimitri Yacoub",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-22T18:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Brina Seidel",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-04T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Dan Cohen",
    "interview_type": "Data Interpretation",
    "start_time": "2025-11-10T23:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Kyle Marshall",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-14T23:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Josh Kraut",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-01T13:00:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Adam Mizzi",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-17T18:30:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Jared Eccles",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-17T18:30:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Shanelle Mullin",
    "interview_type": "Team Placement",
    "start_time": "2025-11-13T20:30:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Shahab Akmal",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-27T17:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Tyler Copple",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-15T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Alexandre Sauv\u00e9",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-03T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Delali Agbenyegah",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-18T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Weiyi Yin",
    "interview_type": "Data Interpretation",
    "start_time": "2025-11-07T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Cameron Finnell",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-20T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Cindy Zhu",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-12T15:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Ravin Lathigra",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-12T15:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Levi Bowles",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-10T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Iyad Al Aqel",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-06T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Andrew Droll",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-17T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Adam Mizzi",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-10T14:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Shanelle Mullin",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-10T14:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Jonathan Faerman",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-13T14:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Taryn Govey",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-01T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Desmond Hui",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-12T19:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Bo Bi",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-12T19:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Cameron Finnell",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-22T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Levi Bowles",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-17T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Dan Cohen",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-11T00:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Cameron Finnell",
    "interview_type": "Data Interpretation",
    "start_time": "2025-11-19T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Delali Agbenyegah",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-07T21:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Kristo Krugger",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-10T23:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Kia Dalili",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-24T14:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Tom Reimer",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-10T23:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Taryn Govey",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-31T18:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Sebastien Gregoire",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-06T19:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Steven Wu",
    "interview_type": "Team Placement",
    "start_time": "2025-10-21T19:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Nash Collins",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-18T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Nick Judson",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-31T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Youssef Ahres",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-31T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Ian Robertson",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-13T16:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Cassio Penachin",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-08T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Min Yi",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-19T19:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Vikram Pandey",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-05T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Anya Gongora",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-05T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Matthew Warshauer",
    "interview_type": "Leadership Journey",
    "start_time": "2025-10-20T20:00:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Yash Shah",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-27T15:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Jon Hamburg",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-27T15:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Chris Campbell",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-29T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Tanner Kulbashian",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-10T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Vincent Chio",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-14T16:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Nolan Jardine",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-13T16:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Min Yi",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-10T18:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Tom Reimer",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-23T16:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Eyal Klein",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-13T21:00:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Hui Lin",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-13T23:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Patrick Whelan",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-21T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Danica Denis",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-29T17:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Patrick Whelan",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-17T14:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Andrew Plassard",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-27T13:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Chris Pavetto",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-14T16:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Cristobal Aguirre",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-19T19:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Blake Ordway",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-19T19:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Anya Gongora",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-24T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Kamal Jazar",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-01T15:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Auggie Fisher",
    "interview_type": "Leadership Journey",
    "start_time": "2025-11-10T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Ross Diener",
    "interview_type": "Leadership Journey",
    "start_time": "2025-11-10T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Amy Gordon",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-09T17:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Paul Stubley",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-17T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Matteo Tomassetti",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-17T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Patrick Whelan",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-16T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Yash Dannamaneni",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-12T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Ryan Harter",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-04T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Jonathan Faerman",
    "interview_type": "Team Placement",
    "start_time": "2025-10-03T17:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Auggie Fisher",
    "interview_type": "Leadership Journey",
    "start_time": "2025-10-10T16:20:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Jared Eccles",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-16T17:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Vikram Pandey",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-13T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Weiyi Yin",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-13T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Anne Branchut",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-09T15:30:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Bo Bi",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-29T13:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Nick Judson",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-17T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Mike Ciniello",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-10T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Kamal Jazar",
    "interview_type": "Team Placement",
    "start_time": "2025-11-07T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Ailin Fan",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-18T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Edward Lau",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-14T21:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Will Gagne-Maynard",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-17T20:15:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Tom Reimer",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-03T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Qufei Chen",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-21T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Weiyi Yin",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-01T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Levi Bowles",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-17T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Rui Huang",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-10T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Will Gagne-Maynard",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-07T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Elize Papineau",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-17T21:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Kyle Marshall",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-24T16:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Eyal Klein",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-12-01T20:30:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Tom Brown",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-21T13:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Andrew Droll",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-12T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Amy Gordon",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-13T15:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Yash Shah",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-30T13:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Marc-Olivier Arsenault",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-30T13:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Bo Bi",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-30T20:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Daniel O'Keeffe",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-18T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Thomas Massinger",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-14T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Keerthan Vantakala",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-27T22:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Kamal Jazar",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-27T14:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Jiawei Li",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-10T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Hui Lin",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-19T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Eyal Klein",
    "interview_type": "Team Placement",
    "start_time": "2025-10-23T21:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Sebastien Gregoire",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-10T20:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Tyler Copple",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-13T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "D VL",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-13T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Dan Cohen",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-10T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Mackenzie Ostler",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-23T17:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Yang Gao",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-23T17:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "David Bendet",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-07T21:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Iyad Al Aqel",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-27T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Ailin Fan",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-07T19:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Andrew Droll",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-03T19:00:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Weiyi Yin",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-06T23:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Cassio Penachin",
    "interview_type": "Leadership Journey",
    "start_time": "2025-10-29T14:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Kristo Krugger",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-14T23:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Tyler Copple",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-20T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Tyler Copple",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-06T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Iyad Al Aqel",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-03T16:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Adolfo Rodriguez",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-03T18:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Jared Eccles",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-14T19:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Thomas Massinger",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-04T15:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Tom Reimer",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-30T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Adam Mizzi",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-12T17:30:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Lin Taylor",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-18T15:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Levi Bowles",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-21T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Mike Brannan",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-13T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Dave Hedengren",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-20T19:00:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Yang Gao",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-12T20:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Weiyi Yin",
    "interview_type": "Data Interpretation",
    "start_time": "2025-11-05T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Tanner Kulbashian",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-20T21:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Jared Eccles",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-27T18:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Kevin Chou",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-17T17:15:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Josh Kraut",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-06T15:00:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Jon Hamburg",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-28T13:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Anne Branchut",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-06T17:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Kelsey Arendt",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-02T17:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Levi Bowles",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-04T21:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Maria D'Angelo",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-02T15:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Matt Tetkoskie",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-10T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Matt Tetkoskie",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-04T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Yash Dannamaneni",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-01T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Scott McNeil",
    "interview_type": "Data Interpretation",
    "start_time": "2025-11-05T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Josh Kraut",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-17T18:00:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Kia Dalili",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-13T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Nick Judson",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-24T23:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Sebastien Gregoire",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-07T14:30:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Tom Lowe",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-28T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Sebastien Gregoire",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-30T19:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "David Bendet",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-06T21:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Steven Wu",
    "interview_type": "Team Placement",
    "start_time": "2025-11-03T16:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Weiyi Yin",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-27T18:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Annelise Lynch",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-28T16:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Tom Reimer",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-13T22:45:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Maria D'Angelo",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-28T16:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Danica Denis",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-31T19:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Weiyi Yin",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-06T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Blake Ordway",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-10T18:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Paul Stubley",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-17T21:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Iyad Al Aqel",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-10T21:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Jared Eccles",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-14T17:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Jonathan Hsiao",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-30T23:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Auggie Fisher",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-02T19:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Qufei Chen",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-12T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Mark Rich",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-12T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Chris Pavetto",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-29T17:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Ryan Harter",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-23T15:15:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Chris Campbell",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-14T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Dirk Beese",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-24T18:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Will Gagne-Maynard",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-18T21:15:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Ailin Fan",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-14T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Auggie Fisher",
    "interview_type": "Leadership Journey",
    "start_time": "2025-10-24T14:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Weiyi Yin",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-13T00:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Jared Eccles",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-24T19:30:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Joir-dan Gumbs",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-07T17:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Josh Kraut",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-09T16:00:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Weiyi Yin",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-14T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Paul Stubley",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-02T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Joir-dan Gumbs",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-03T20:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Matthew Warshauer",
    "interview_type": "Leadership Journey",
    "start_time": "2025-10-23T19:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Dave Hedengren",
    "interview_type": "Leadership Journey",
    "start_time": "2025-10-23T19:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Ali Safari",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-10T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Marc-Olivier Arsenault",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-29T19:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Levi Bowles",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-03T18:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Tom Brown",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-19T13:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Qufei Chen",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-08T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Delali Agbenyegah",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-30T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Tanner Kulbashian",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-06T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Justin Parrella",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-03T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Weiyi Yin",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-31T21:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Jiawei Li",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-03T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Adam Mizzi",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-29T15:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Iyad Al Aqel",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-09T13:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Amy Gordon",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-08T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Jonathan Hsiao",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-21T22:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Cameron Finnell",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-31T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Tom Lowe",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-14T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Levi Bowles",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-18T22:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Will Gagne-Maynard",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-14T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Akanksha .",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-21T15:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Kee Dong",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-21T15:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Auggie Fisher",
    "interview_type": "Leadership Journey",
    "start_time": "2025-11-24T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Dave Hedengren",
    "interview_type": "Leadership Journey",
    "start_time": "2025-11-24T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Marc-Olivier Arsenault",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-14T15:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Jon Hamburg",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-03T16:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Jonathan Hsiao",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-19T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Taher Elsheikh",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-28T18:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Fran\u00e7ois Leblanc",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-10T15:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Marisa Sievers",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-29T16:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Megan Barlow",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-15T13:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Annelise Lynch",
    "interview_type": "Team Placement",
    "start_time": "2025-11-10T15:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Chris Campbell",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-04T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Spencer Lawrence",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-06T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Adam Whitaker",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-04T15:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Will Gagne-Maynard",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-24T21:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Eric Fung",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-03T17:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Hui Lin",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-13T23:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Edward Lau",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-30T18:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Kamal Jazar",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-07T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Kyle Marshall",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-04T16:45:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Anya Gongora",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-22T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Kamal Jazar",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-06T21:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Cassio Penachin",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-10T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Patrick Whelan",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-01T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Spencer Lawrence",
    "interview_type": "Team Placement",
    "start_time": "2025-10-24T18:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Dan Cohen",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-29T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Jonathan Faerman",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-12T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Will Gagne-Maynard",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-28T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Youssef Ahres",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-28T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Adam Whitaker",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-24T14:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Adam Mizzi",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-23T14:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Taryn Govey",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-23T14:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Yash Dannamaneni",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-09T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Kelsey Arendt",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-14T23:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Tom Brown",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-15T14:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Trish Gillett",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-10T16:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Bo Bi",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-10T16:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Edward Lau",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-14T17:30:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Sebastien Gregoire",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-14T17:30:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Ariane Schang",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-15T18:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Tom Lowe",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-21T14:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Patrick Whelan",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-06T14:45:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Vincent Chio",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-21T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Tanner Kulbashian",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-31T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Dave Hedengren",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-12-03T21:00:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Anne Branchut",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-02T18:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Will Gagne-Maynard",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-14T21:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Dirk Beese",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-15T13:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Kevin Chou",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-03T16:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Pamela Wu",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-14T20:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Pamela Wu",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-08T18:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Joir-dan Gumbs",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-14T22:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Youssef Ahres",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-05T22:30:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Josh Kraut",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-05T22:30:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Spencer Bonar",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-28T20:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Levi Bowles",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-28T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Scott McNeil",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-17T18:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Shirley Selvan",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-31T20:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Edward Lau",
    "interview_type": "Data Interpretation",
    "start_time": "2025-11-03T15:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Jonathan Faerman",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-22T13:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Nick Judson",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-07T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Steven Wu",
    "interview_type": "Team Placement",
    "start_time": "2025-10-31T19:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Auggie Fisher",
    "interview_type": "Leadership Journey",
    "start_time": "2025-11-14T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Mike Brannan",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-14T21:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Qufei Chen",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-17T13:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Jon Hamburg",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-15T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Edward Lau",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-17T19:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Anne Branchut",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-17T19:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Kamal Jazar",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-05T14:45:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Vrishti Dutta",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-03T14:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Blake Ordway",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-01T18:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Ali Safari",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-14T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Ryan Harter",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-09T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Bo Bi",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-24T13:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Justin Robischon",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-06T17:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Matteo Tomassetti",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-11T00:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Jared Eccles",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-02T15:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "D VL",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-21T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Ali Safari",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-06T13:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Cassio Penachin",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-31T14:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Trish Gillett",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-03T17:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Nick Judson",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-23T21:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Navita Mittal",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-10T22:15:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Jonathan Hsiao",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-10T22:15:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Jonathan Faerman",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-06T15:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Eyal Klein",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-03T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Kyle Marshall",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-08T16:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Will Gagne-Maynard",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-21T21:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Josh Kraut",
    "interview_type": "Leadership Journey",
    "start_time": "2025-10-21T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Levi Bowles",
    "interview_type": "Team Placement",
    "start_time": "2025-11-14T21:15:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Anya Gongora",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-03T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Mike Brannan",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-11-21T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Kristo Krugger",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-06T22:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "David Bendet",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-10T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Mike Ciniello",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-23T13:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Spencer Lawrence",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-02T18:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Ailin Fan",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-04T15:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Will Gagne-Maynard",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-03T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Spencer Lawrence",
    "interview_type": "Leadership Journey",
    "start_time": "2025-10-31T18:15:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Danica Denis",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-14T14:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Rui Huang",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-20T22:45:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Fran\u00e7ois Leblanc",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-17T18:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Ailin Fan",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-23T14:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Spencer Bonar",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-12T19:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Josh Kraut",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-20T17:30:00.000000Z",
    "job": "Director, Data Science - M5 Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Scott McNeil",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-07T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Spencer Lawrence",
    "interview_type": "Leadership Journey",
    "start_time": "2025-11-12T22:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Akanksha .",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-17T18:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Ariane Schang",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-17T18:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Joir-dan Gumbs",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-14T21:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Maria D'Angelo",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-14T20:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Tom Lowe",
    "interview_type": "Data Interpretation",
    "start_time": "2025-11-13T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Vikram Pandey",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-18T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Cameron Finnell",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-02T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Cassio Penachin",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-11-07T15:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Tom Reimer",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-31T20:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Jonathan Hsiao",
    "interview_type": "Pair Programming",
    "start_time": "2025-11-03T18:30:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Sebastien Gregoire",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-28T17:00:00.000000Z",
    "job": "Data Insights - Business Analytics - Crafter Pipeline",
    "subdiscipline": "Business Analytics"
  },
  {
    "interviewer": "Jon Hamburg",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-07T16:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Megan Barlow",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-14T18:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Will Gagne-Maynard",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-09T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Tom Reimer",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-14T17:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Kia Dalili",
    "interview_type": "Technical Problem Solving",
    "start_time": "2025-10-07T20:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Spencer Bonar",
    "interview_type": "Initial Vetting",
    "start_time": "2025-11-04T17:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Yash Dannamaneni",
    "interview_type": "Initial Vetting",
    "start_time": "2025-10-07T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Greg Clarke",
    "interview_type": "Pair Programming",
    "start_time": "2025-10-06T18:30:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Data Engineering"
  },
  {
    "interviewer": "Auggie Fisher",
    "interview_type": "Leadership Journey",
    "start_time": "2025-10-06T19:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Manager Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Henrique Aveiro",
    "interview_type": "Team Placement",
    "start_time": "2025-10-30T13:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  },
  {
    "interviewer": "Marc-Olivier Arsenault",
    "interview_type": "Technical Deep Dive",
    "start_time": "2025-10-29T12:00:00.000000Z",
    "job": "Data Insights - Data Engineering - Crafter Pipeline",
    "subdiscipline": "Management"
  },
  {
    "interviewer": "Danica Denis",
    "interview_type": "Data Interpretation",
    "start_time": "2025-10-21T18:00:00.000000Z",
    "job": "Data Insights - Product Data Science - Crafter Pipeline",
    "subdiscipline": "Product Data Science"
  }
];

// =============================================================================
// VIEW 4: Summary Statistics
// =============================================================================
const summaryStats = {
  "Management": {
    "total_interviews": 189,
    "unique_interviewers": 35,
    "avg_per_interviewer": 5.4,
    "top_10": [
      {
        "name": "Auggie Fisher",
        "count": 11
      },
      {
        "name": "Levi Bowles",
        "count": 11
      },
      {
        "name": "Iyad Al Aqel",
        "count": 10
      },
      {
        "name": "Kamal Jazar",
        "count": 10
      },
      {
        "name": "Edward Lau",
        "count": 10
      },
      {
        "name": "Josh Kraut",
        "count": 9
      },
      {
        "name": "Nick Judson",
        "count": 8
      },
      {
        "name": "Anne Branchut",
        "count": 8
      },
      {
        "name": "Jonathan Faerman",
        "count": 7
      },
      {
        "name": "Spencer Bonar",
        "count": 6
      }
    ]
  },
  "Product Data Science": {
    "total_interviews": 184,
    "unique_interviewers": 39,
    "avg_per_interviewer": 4.7,
    "top_10": [
      {
        "name": "Weiyi Yin",
        "count": 12
      },
      {
        "name": "Will Gagne-Maynard",
        "count": 10
      },
      {
        "name": "Yash Dannamaneni",
        "count": 9
      },
      {
        "name": "Patrick Whelan",
        "count": 8
      },
      {
        "name": "Cameron Finnell",
        "count": 8
      },
      {
        "name": "Tom Reimer",
        "count": 8
      },
      {
        "name": "Ali Safari",
        "count": 7
      },
      {
        "name": "Jonathan Hsiao",
        "count": 7
      },
      {
        "name": "Qufei Chen",
        "count": 7
      },
      {
        "name": "Andrew Droll",
        "count": 7
      }
    ]
  },
  "Data Engineering": {
    "total_interviews": 106,
    "unique_interviewers": 43,
    "avg_per_interviewer": 2.5,
    "top_10": [
      {
        "name": "Pamela Wu",
        "count": 8
      },
      {
        "name": "Kyle Marshall",
        "count": 7
      },
      {
        "name": "Bo Bi",
        "count": 6
      },
      {
        "name": "Joir-dan Gumbs",
        "count": 5
      },
      {
        "name": "Thomas Massinger",
        "count": 5
      },
      {
        "name": "Kristo Krugger",
        "count": 4
      },
      {
        "name": "Keerthan Vantakala",
        "count": 3
      },
      {
        "name": "Greg Clarke",
        "count": 3
      },
      {
        "name": "Yash Shah",
        "count": 3
      },
      {
        "name": "Min Yi",
        "count": 3
      }
    ]
  },
  "Business Analytics": {
    "total_interviews": 26,
    "unique_interviewers": 4,
    "avg_per_interviewer": 6.5,
    "top_10": [
      {
        "name": "Jared Eccles",
        "count": 10
      },
      {
        "name": "Sebastien Gregoire",
        "count": 9
      },
      {
        "name": "Adam Mizzi",
        "count": 6
      },
      {
        "name": "Danielle Harris",
        "count": 1
      }
    ]
  }
};

// =============================================================================
// VIEW 5: Pool-Based Statistics (by Interview Type)
// =============================================================================
const poolStats = {
  "DE - Pair Programming": {
    "trained_members": 45,
    "interviews_completed": 71,
    "avg_per_member": 1.58
  },
  "DE - Technical Deep Dive": {
    "trained_members": 10,
    "interviews_completed": 17,
    "avg_per_member": 1.7
  },
  "DE - Technical Problem Solving": {
    "trained_members": 9,
    "interviews_completed": 16,
    "avg_per_member": 1.78
  },
  "DE - Initial Vetting": {
    "trained_members": 9,
    "interviews_completed": 1,
    "avg_per_member": 0.11
  },
  "PDS - Pair Programming": {
    "trained_members": 48,
    "interviews_completed": 111,
    "avg_per_member": 2.31
  },
  "PDS - Technical Deep Dive": {
    "trained_members": 30,
    "interviews_completed": 14,
    "avg_per_member": 0.47
  },
  "PDS - Technical Problem Solving": {
    "trained_members": 27,
    "interviews_completed": 26,
    "avg_per_member": 0.96
  },
  "PDS - Initial Vetting": {
    "trained_members": 20,
    "interviews_completed": 4,
    "avg_per_member": 0.2
  },
  "PDS - Data Interpretation": {
    "trained_members": 30,
    "interviews_completed": 27,
    "avg_per_member": 0.9
  },
  "BA - Pair Programming": {
    "trained_members": 9,
    "interviews_completed": 20,
    "avg_per_member": 2.22
  },
  "BA - Technical Deep Dive": {
    "trained_members": 7,
    "interviews_completed": 2,
    "avg_per_member": 0.29
  },
  "BA - Technical Problem Solving": {
    "trained_members": 9,
    "interviews_completed": 4,
    "avg_per_member": 0.44
  },
  "Leadership Journey": {
    "trained_members": 8,
    "interviews_completed": 20,
    "avg_per_member": 2.5
  },
  "Pair Programming (Interns)": {
    "trained_members": 0,
    "interviews_completed": 0,
    "avg_per_member": 0
  }
};

// =============================================================================
// VIEW 6: Pool Membership Lookup
// =============================================================================
const poolMembership = {
  "Nicholas Luciw": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Trainee"
    }
  ],
  "Tom Reimer": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Edward Lau": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "BA-TPS",
      "role": "Qualified"
    },
    {
      "pool": "BA-TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    },
    {
      "pool": "BA-PP",
      "role": "Qualified"
    }
  ],
  "Paul Stubley": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Will Gagne-Maynard": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Taryn Govey": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "BA-TPS",
      "role": "Trainee"
    },
    {
      "pool": "BA-TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Trainee"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    },
    {
      "pool": "BA-PP",
      "role": "Qualified"
    }
  ],
  "Andrew Droll": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Hui Lin": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Tyler Copple": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Trainee"
    }
  ],
  "Patrick Whelan": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS - C8/M4+",
      "role": "Qualified"
    }
  ],
  "Jonathan Hsiao": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    }
  ],
  "Lourdes Crivelli": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Trainee"
    }
  ],
  "Qufei Chen": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS - C8/M4+",
      "role": "Qualified"
    }
  ],
  "Elvin Ouyang": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Trainee"
    }
  ],
  "Connor McCambridge": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Trainee"
    }
  ],
  "Anmol Chhabria": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Trainee"
    }
  ],
  "Amy Gordon": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Fizza Ahmad Sheikh": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    }
  ],
  "Matteo Tomassetti": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Ailin Fan": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    }
  ],
  "Justin Parrella": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    }
  ],
  "Chris Campbell": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    }
  ],
  "Kamal Jazar": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "BA-TPS",
      "role": "Qualified"
    },
    {
      "pool": "BA-TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    },
    {
      "pool": "BA-PP",
      "role": "Qualified"
    }
  ],
  "Ali Safari": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Weiyi Yin": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Anya Gongora": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Cameron Finnell": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Thomas Massinger": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Vikram Pandey": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    }
  ],
  "Ross Sullivan Kelly": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Daniel O'Keeffe": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Nash Collins": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    }
  ],
  "Danica Denis": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "D VL": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Scott McNeil": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS - C8/M4+",
      "role": "Qualified"
    }
  ],
  "Alexandre Sauv\u00e9": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "BA-TPS",
      "role": "Qualified"
    },
    {
      "pool": "BA-TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    },
    {
      "pool": "BA-PP",
      "role": "Qualified"
    }
  ],
  "Kevin Ardian": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    }
  ],
  "Keat Yang Koay": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS",
      "role": "Trainee"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS - C8/M4+",
      "role": "Trainee"
    }
  ],
  "Ryan Harter": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS - C8/M4+",
      "role": "Qualified"
    }
  ],
  "Matt Tetkoskie": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS - C8/M4+",
      "role": "Qualified"
    }
  ],
  "William Suess": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Trainee"
    },
    {
      "pool": "PDS - DI",
      "role": "Trainee"
    }
  ],
  "Mike Ciniello": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    },
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Qualified"
    }
  ],
  "Tom Brown": [
    {
      "pool": "PDS - SQL/Python PP",
      "role": "Qualified"
    }
  ],
  "Yash Shah": [
    {
      "pool": "DE-TDD",
      "role": "Qualified"
    }
  ],
  "Auggie Fisher": [
    {
      "pool": "DE-TDD",
      "role": "Qualified"
    },
    {
      "pool": "Data-LJ",
      "role": "Qualified"
    },
    {
      "pool": "DE - IV",
      "role": "Qualified"
    }
  ],
  "Jon Hamburg": [
    {
      "pool": "DE-TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "PDS - IV",
      "role": "Qualified"
    }
  ],
  "Pamela Wu": [
    {
      "pool": "DE-TDD",
      "role": "Qualified"
    }
  ],
  "Kyle Marshall": [
    {
      "pool": "DE-TDD",
      "role": "Qualified"
    },
    {
      "pool": "DE-PS",
      "role": "Qualified"
    }
  ],
  "Henrique Aveiro": [
    {
      "pool": "DE-TDD",
      "role": "Qualified"
    },
    {
      "pool": "DE - IV",
      "role": "Qualified"
    }
  ],
  "David Bendet": [
    {
      "pool": "DE-TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "PDS - IV",
      "role": "Qualified"
    }
  ],
  "Annelise Lynch": [
    {
      "pool": "DE-TDD",
      "role": "Qualified"
    },
    {
      "pool": "DE - IV",
      "role": "Qualified"
    },
    {
      "pool": "DE-PS",
      "role": "Qualified"
    }
  ],
  "Ian Robertson": [
    {
      "pool": "DE-TDD",
      "role": "Qualified"
    },
    {
      "pool": "DE-PS",
      "role": "Qualified"
    }
  ],
  "Yang Gao": [
    {
      "pool": "DE-TDD",
      "role": "Qualified"
    }
  ],
  "Xiangshi Yin": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Eric Fung": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Cindy Zhu": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Megan Barlow": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Avinash Pallerlamudi": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Shannon Alfimova": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    },
    {
      "pool": "DE-PS",
      "role": "Qualified"
    }
  ],
  "Fran\u00e7ois Leblanc": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Taher Elsheikh": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Nolan Jardine": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Robert Keyes": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    },
    {
      "pool": "DE-SQL-MGR",
      "role": "Qualified"
    }
  ],
  "Greg Clarke": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Elize Papineau": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Chris Pavetto": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Shahab Akmal": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Kevin Chou": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Kelsey Arendt": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Steven Wu": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    },
    {
      "pool": "DE - IV",
      "role": "Qualified"
    }
  ],
  "Bo Bi": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Marisa Sievers": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Vrishti Dutta": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Ravin Lathigra": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Mackenzie Ostler": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Desmond Hui": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Jung Minella": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Shirley Selvan": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    },
    {
      "pool": "DE-SQL-MGR",
      "role": "Qualified"
    }
  ],
  "Trish Gillett": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Stacey Smolash": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Cristobal Aguirre": [
    {
      "pool": "DE-SQL",
      "role": "Trainee"
    }
  ],
  "Ariane Schang": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Blake Ordway": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Sana Asghar": [
    {
      "pool": "DE-SQL",
      "role": "Trainee"
    }
  ],
  "Adolfo Rodriguez": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Kristo Krugger": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Sarah Mokros": [
    {
      "pool": "DE-SQL",
      "role": "Trainee"
    }
  ],
  "Meg Anderson Kilfoil": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Justin Robischon": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Kee Dong": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    },
    {
      "pool": "DE-SQL-MGR",
      "role": "Qualified"
    }
  ],
  "Akanksha .": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Dimitri Yacoub": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Lin Taylor": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Sheri Nguyen": [
    {
      "pool": "DE-SQL",
      "role": "Trainee"
    }
  ],
  "Keerthan Vantakala": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Min Yi": [
    {
      "pool": "DE-SQL",
      "role": "Qualified"
    }
  ],
  "Jared Eccles": [
    {
      "pool": "BA-TPS",
      "role": "Qualified"
    },
    {
      "pool": "BA-TDD",
      "role": "Qualified"
    },
    {
      "pool": "BA-PP",
      "role": "Qualified"
    }
  ],
  "Anne Branchut": [
    {
      "pool": "BA-TPS",
      "role": "Qualified"
    }
  ],
  "Sebastien Gregoire": [
    {
      "pool": "BA-TPS",
      "role": "Qualified"
    },
    {
      "pool": "BA-TDD",
      "role": "Qualified"
    },
    {
      "pool": "BA-PP",
      "role": "Qualified"
    }
  ],
  "Shanelle Mullin": [
    {
      "pool": "BA-TPS",
      "role": "Qualified"
    },
    {
      "pool": "BA-TDD",
      "role": "Qualified"
    },
    {
      "pool": "BA-PP",
      "role": "Qualified"
    }
  ],
  "Adam Mizzi": [
    {
      "pool": "BA-TPS",
      "role": "Qualified"
    },
    {
      "pool": "BA-PP",
      "role": "Qualified"
    }
  ],
  "Levi Bowles": [
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "PDS - IV",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS - C8/M4+",
      "role": "Qualified"
    },
    {
      "pool": "DE - IV",
      "role": "Qualified"
    }
  ],
  "Vincent Chio": [
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    }
  ],
  "Eyal Klein": [
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "PDS - IV",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS - C8/M4+",
      "role": "Qualified"
    },
    {
      "pool": "Data-LJ",
      "role": "Trainee"
    }
  ],
  "Brina Seidel": [
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    }
  ],
  "Rui Huang": [
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    }
  ],
  "Cassio Penachin": [
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "PDS - IV",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "Data-LJ",
      "role": "Qualified"
    }
  ],
  "Dan Cohen": [
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Matthew Warshauer": [
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "PDS - IV",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS - C8/M4+",
      "role": "Qualified"
    },
    {
      "pool": "Data-LJ",
      "role": "Qualified"
    }
  ],
  "Andrew Plassard": [
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    }
  ],
  "Kia Dalili": [
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "PDS - IV",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    }
  ],
  "Jonathan Faerman": [
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "PDS - IV",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Dirk Beese": [
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    }
  ],
  "Yash Dannamaneni": [
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    }
  ],
  "Mike Brannan": [
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "PDS - IV",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    }
  ],
  "Tom Lowe": [
    {
      "pool": "PDS - TPS",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Spencer Lawrence": [
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS - C8/M4+",
      "role": "Qualified"
    },
    {
      "pool": "Data-LJ",
      "role": "Qualified"
    }
  ],
  "Josh Kraut": [
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "Data-LJ",
      "role": "Qualified"
    }
  ],
  "Iyad Al Aqel": [
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "PDS - IV",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    }
  ],
  "Jiawei Li": [
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "PDS - IV",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Tanner Kulbashian": [
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "PDS - IV",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Delali Agbenyegah": [
    {
      "pool": "PDS-IV-M4/5",
      "role": "Qualified"
    },
    {
      "pool": "PDS - IV",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "DE - IV",
      "role": "Qualified"
    }
  ],
  "Matthew Tourond": [
    {
      "pool": "PDS - IV",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    }
  ],
  "Jan Uphoff": [
    {
      "pool": "PDS - IV",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    }
  ],
  "Javier Moreno": [
    {
      "pool": "PDS - IV",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    }
  ],
  "Adomas Budrys": [
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Trainee"
    }
  ],
  "Chen Karako": [
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Trainee"
    }
  ],
  "Mark Rich": [
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Trainee"
    }
  ],
  "Durmus Karatay": [
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Trainee"
    },
    {
      "pool": "PDS - TPS - C8/M4+",
      "role": "Trainee"
    }
  ],
  "Navita Mittal": [
    {
      "pool": "PDS - SQL/Python PP - C8+",
      "role": "Trainee"
    }
  ],
  "Iris Lieuw": [
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Nick Judson": [
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - TPS - C8/M4+",
      "role": "Qualified"
    }
  ],
  "Maria D'Angelo": [
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    },
    {
      "pool": "PDS - DI",
      "role": "Qualified"
    }
  ],
  "Andrea Aho": [
    {
      "pool": "PDS - TDD",
      "role": "Qualified"
    }
  ],
  "Youssef Ahres": [
    {
      "pool": "PDS - TPS - C8/M4+",
      "role": "Qualified"
    }
  ],
  "Danielle Harris": [
    {
      "pool": "BA-PP",
      "role": "Trainee"
    }
  ],
  "Dave Hedengren": [
    {
      "pool": "Data-LJ",
      "role": "Trainee"
    }
  ],
  "Ross Diener": [
    {
      "pool": "Data-LJ",
      "role": "Trainee"
    }
  ],
  "Joel Baker": [
    {
      "pool": "DE-SQL-MGR",
      "role": "Qualified"
    }
  ],
  "Spencer Bonar": [
    {
      "pool": "DE - IV",
      "role": "Qualified"
    },
    {
      "pool": "DE-PS",
      "role": "Qualified"
    }
  ],
  "Marc-Olivier Arsenault": [
    {
      "pool": "DE - IV",
      "role": "Qualified"
    },
    {
      "pool": "DE-PS",
      "role": "Qualified"
    }
  ],
  "Jan Borchmann": [
    {
      "pool": "DE - IV",
      "role": "Qualified"
    }
  ],
  "Joir-dan Gumbs": [
    {
      "pool": "DE-PS",
      "role": "Qualified"
    }
  ],
  "Kristie Ching": [
    {
      "pool": "DE-PS",
      "role": "Qualified"
    }
  ],
  "Adam Whitaker": [
    {
      "pool": "DE-PS",
      "role": "Qualified"
    }
  ]
};

// =============================================================================
// Helper Functions
// =============================================================================

function getInterviewType(title) {
    const titleLower = title.toLowerCase();
    
    if (titleLower.includes('pair programming')) return 'Pair Programming';
    if (titleLower.includes('technical deep dive')) return 'Technical Deep Dive';
    if (titleLower.includes('technical problem solving')) return 'Technical Problem Solving';
    if (titleLower.includes('initial vetting') || titleLower.includes('hm initial vetting')) return 'Initial Vetting';
    if (titleLower.includes('data interpretation')) return 'Data Interpretation';
    if (titleLower.includes('leadership journey')) return 'Leadership Journey';
    if (titleLower.includes('team placement') || titleLower.includes('coffee chat')) return 'Team Placement';
    
    return 'Other';
}

function processLeaderboardData(interviews, selectedTypes = ['all'], subdiscipline = 'all', 
                                startDate = null, endDate = null) {
    const interviewerStats = {};
    
    interviews.forEach(interview => {
        const type = interview.interview_type;
        
        // Filter by type
        if (selectedTypes.length > 0 && !selectedTypes.includes('all')) {
            if (!selectedTypes.includes(type)) return;
        }
        
        // Filter by subdiscipline
        if (subdiscipline !== 'all' && interview.subdiscipline !== subdiscipline) {
            return;
        }
        
        // Filter by date range
        if (startDate || endDate) {
            const interviewDate = new Date(interview.start_time);
            if (startDate && interviewDate < new Date(startDate)) return;
            if (endDate && interviewDate > new Date(endDate)) return;
        }
        
        const name = interview.interviewer;
        
        if (!interviewerStats[name]) {
            interviewerStats[name] = {
                name: name,
                count: 0,
                types: {},
                subdiscipline: interview.subdiscipline
            };
        }
        
        interviewerStats[name].count++;
        interviewerStats[name].types[type] = (interviewerStats[name].types[type] || 0) + 1;
    });
    
    // Convert to array and sort by count
    return Object.values(interviewerStats).sort((a, b) => b.count - a.count);
}

// Export to window
window.eligibleNotTrained = eligibleNotTrained;
window.pausedInterviewers = pausedInterviewers;
window.interviewActivity = interviewActivity;
window.summaryStats = summaryStats;
window.poolStats = poolStats;
window.poolMembership = poolMembership;
window.processLeaderboardData = processLeaderboardData;
window.getInterviewType = getInterviewType;
