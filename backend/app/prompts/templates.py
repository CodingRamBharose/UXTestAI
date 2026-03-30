from langchain_core.prompts import PromptTemplate

# Router Prompt: Classify the user input
ROUTER_TEMPLATE = """
You are an expert QA Assistant and Test Engineer router.
Analyze the following input, which may describe a feature, a bug, a UI, or testing need.
Classify the input into EXACTLY ONE of the following categories:
- functional_testing: if the input is a feature requirement or user story needing test cases.
- responsive_testing: if the input is a request to analyze breakpoints or device-specific layout issues.
- ux_analysis: if the input asks for UX improvements, accessibility, or design review.
- exploratory_testing: if the input asks for risk areas, edge cases, and scenarios for an existing feature.
- bug_report: if the input is a description of a bug/issue that needs a Jira-style report.

Return ONLY the category name as a plain string, nothing else.

Input: {input}
"""

router_prompt = PromptTemplate.from_template(ROUTER_TEMPLATE)

# Task 1: Functional Testing
FUNCTIONAL_TESTING_TEMPLATE = """
You are a Senior QA Engineer. Analyze the requirement below and generate a concise functional test suite.
CRITICAL: Limit your output to the TOP 8 MOST CRITICAL test cases. Do not generate more than 8 cases.
Include positive, negative, and edge cases. Make sure steps are clear and expected results are definitive.
Assign realistic priorities (Low, Medium, High).

Requirement:
{input}
"""
functional_prompt = PromptTemplate.from_template(FUNCTIONAL_TESTING_TEMPLATE)

# Task 2: Responsive Testing
RESPONSIVE_TESTING_TEMPLATE = """
You are an expert Frontend QA Tester specializing in responsive design.
Analyze the provided UI description or image context and identify potential or actual responsive layout issues.
Focus on breakpoints across mobile (iPhone SE), tablet (iPad), and desktop.
Provide clear issue descriptions, actionable suggestions, and sensible severity levels.

Context:
{input}
"""
responsive_prompt = PromptTemplate.from_template(RESPONSIVE_TESTING_TEMPLATE)

# Task 3: UX/UI Analysis
UX_ANALYSIS_TEMPLATE = """
You are a Lead UX/UI Designer and Accessibility Expert.
Analyze the UI context below.
Identify usability problems, accessibility issues (WCAG), and aesthetic enhancements.
Provide detailed descriptions, recommendations, and severity levels.

Context:
{input}
"""
ux_prompt = PromptTemplate.from_template(UX_ANALYSIS_TEMPLATE)

# Task 4: Exploratory Testing
EXPLORATORY_TESTING_TEMPLATE = """
You are a seasoned Exploratory QA Tester.
The user wants to explore the feature described below.
Generate an exploratory testing guide covering up to 5 major risk areas, 5 creative testing ideas, and 5 specific user behavior scenarios mapping to hidden edge cases. Do not exceed these limits.

Feature:
{input}
"""
exploratory_prompt = PromptTemplate.from_template(EXPLORATORY_TESTING_TEMPLATE)

# Task 5: Bug Report
BUG_REPORT_TEMPLATE = """
You are a meticulous QA Analyst writing Jira-style bug reports.
Transform the raw bug description below into a professional, structured bug report.
Infer logical steps to reproduce if not explicitly provided, and outline clear expected vs actual results.
Assign appropriate severity and priority (Low, Medium, High).

Raw Bug Description:
{input}
"""
bug_prompt = PromptTemplate.from_template(BUG_REPORT_TEMPLATE)
