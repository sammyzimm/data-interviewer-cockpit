# Quick Start Guide - Interviewer Dashboard

## What You Have

An interactive web dashboard showing Data Insights interviewer activity for October 2025.

## How to View

**Just open the file in your browser:**

```bash
open site/index.html
```

Or double-click `index.html` in Finder.

## Features You Can Use Right Now

### 1. Switch Between Tabs
Click the tabs at the top to view different teams:
- **Overall Data Insights** - Everyone
- **Data Engineering** - DE team only
- **Product Data Science** - PDS team only  
- **Business Analytics** - BA team only
- **Managers** - Management interviewers

### 2. Filter by Interview Type
**Smart filters** - only shows types relevant to the current tab!

Available filters change based on the tab you're viewing:
- ☑️ Pair Programming
- ☑️ Technical Deep Dive
- ☑️ Technical Problem Solving
- ☑️ Initial Vetting
- ☑️ Data Interpretation
- ☑️ Leadership Journey
- ☑️ Team Placement

💡 **Tip**: Switch tabs to see filters automatically adapt!

Click **Apply Filters** to update the leaderboards.

### 3. View Leaderboards
Each tab shows:
- 📊 Total interviews conducted
- 👥 Number of active interviewers
- 🏆 Ranked list of top interviewers
- 🎯 Interview type breakdown for each person
- 📈 **Stacked bar chart** showing top 20 interviewers visually
  - Hover over bars to see details
  - Different colors for each interview type
  - Updates automatically when you apply filters

## Current Data

- **Month**: October 2025
- **Total Interviews**: 367
- **Active Interviewers**: 112
- **Top Interview Type**: Pair Programming (153)

## Update with New Data

When you get new Ashby CSVs:

```bash
# 1. Put the new CSV in current/ directory
# 2. Run the processing script
python3 process_data_for_site.py

# 3. Refresh your browser
```

## Tips

- **Top 3 performers** have golden rank numbers
- **Hover over rows** to highlight them
- **Smart filters** adapt to each tab - only shows relevant types
- **Works offline** - no internet needed
- **Mobile friendly** - view on phone/tablet

## Need Help?

See the full `README.md` in the site folder for technical details.

---

**That's it! Enjoy exploring the data! 🎉**

