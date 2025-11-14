# Data Insights Interviewer Dashboard

An interactive web dashboard for exploring and visualizing Data Insights interviewer activity data from October 2025.

## Features

### Tabs for Different Subdisciplines
- **Overall Data Insights**: View all interviewing activity across the organization
- **Data Engineering (DE)**: Focus on Data Engineering interviewers
- **Product Data Science (PDS)**: Focus on Product Data Science interviewers
- **Business Analytics (BA)**: Focus on Business Analytics interviewers
- **Managers**: Focus on management-level interviewers

### Interactive Leaderboards
Each tab displays:
- Total number of interviews conducted
- Number of active interviewers
- Ranked leaderboard showing:
  - Interviewer name
  - Total interview count
  - Breakdown by interview type
- **Stacked bar chart visualization**:
  - Visual representation of top 20 interviewers
  - Different colors for each interview type
  - Responsive to filter selections
  - Interactive tooltips with detailed breakdowns

### Flexible Filtering
**Smart, context-aware filters** that adapt to each tab:
- Only shows interview types that exist in current tab's data
- Prevents filtering by types with 0 results
- Automatically updates when switching tabs

Available interview types:
- Pair Programming
- Technical Deep Dive
- Technical Problem Solving
- Initial Vetting
- Data Interpretation
- Leadership Journey
- Team Placement

Select one or multiple interview types to dynamically update all leaderboards.

## How to Use

### View the Dashboard
1. Open `index.html` in any modern web browser
2. No server required - it's a static site!

### Navigate
- Click on tabs to switch between subdisciplines
- Use checkboxes to select interview types
- Click "Apply Filters" to update the leaderboards

### Update Data
To refresh with new data from Ashby:

1. Ensure you have the latest CSV files in the `current/` directory
2. Run the data processing script:
   ```bash
   python3 process_data_for_site.py
   ```
3. Refresh the browser to see updated data

## Data Source

The dashboard uses data from:
- **Employee Data**: `data/2025-10/employee_data_oct2025.csv`
- **Interview Records**: `current/Hacky Data Interviewer leaderboard 2025-10-31T1712.csv`

## October 2025 Statistics

- **Total Interviews**: 367
- **Active Interviewers**: 112
- **Most Common Interview Type**: Pair Programming (153 interviews)

## Technical Details

### Files
- `index.html`: Main HTML structure
- `styles.css`: Styling and responsive design
- `data.js`: Interview data and processing logic (auto-generated)
- `app.js`: Interactive functionality

### Technologies
- Pure HTML, CSS, and JavaScript (no frameworks required)
- Chart.js 4.4.0 for data visualization
- Responsive design for mobile and desktop
- Modern CSS Grid and Flexbox layouts

### Browser Compatibility
Works in all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Future Enhancements

Potential features to add:
- Date range filtering
- Export leaderboards to CSV
- Trend charts over time
- Interview type distribution pie charts
- Search functionality for specific interviewers
- Downloadable chart images

