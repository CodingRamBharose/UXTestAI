from typing import List, Optional
from pydantic import BaseModel, Field
from enum import Enum

# Common schemas
class SeverityEnum(str, Enum):
    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"

# 1. Functional Test Case Generator
class TestCase(BaseModel):
    id: str = Field(description="Unique ID for the test case, e.g., TC-001")
    title: str = Field(description="Short, descriptive title of the test case")
    description: str = Field(description="Detailed description of what is being tested")
    steps: List[str] = Field(description="Step-by-step instructions to execute the test")
    expected_result: str = Field(description="The expected outcome of the test")
    priority: SeverityEnum = Field(description="Priority of the test case")
    type: str = Field(description="Type of test (positive, negative, edge case)")

class FunctionalTestSuite(BaseModel):
    task: str = Field(default="functional_testing")
    test_cases: List[TestCase] = Field(description="List of functional test cases")

# 2. Responsive Testing Analyzer
class ResponsiveIssue(BaseModel):
    device_type: str = Field(description="The type of device (mobile, tablet, desktop)")
    issue_description: str = Field(description="Description of the responsiveness issue")
    suggestion: str = Field(description="Suggested fix for the issue")
    severity: SeverityEnum = Field(description="Severity of the issue")

class ResponsiveAnalysis(BaseModel):
    task: str = Field(default="responsive_testing")
    issues: List[ResponsiveIssue] = Field(description="List of responsiveness/layout issues across different breakpoints")

# 3. UX/UI Issue Analyzer
class UXIssue(BaseModel):
    issue_type: str = Field(description="Type of issue (e.g., accessibility, usability, aesthetic)")
    description: str = Field(description="Detailed description of the UX/UI issue")
    recommendation: str = Field(description="Actionable recommendation to improve the UX/UI")
    severity: SeverityEnum = Field(description="Severity of the UX/UI issue")

class UXAnalysis(BaseModel):
    task: str = Field(default="ux_analysis")
    issues: List[UXIssue] = Field(description="List of UX and UI issues found")

# 4. Exploratory Testing Guide Generator
class RiskArea(BaseModel):
    area: str = Field(description="The specific functional or UX area that poses a risk")
    reason: str = Field(description="Why this area is considered a risk")

class ExplorableScenario(BaseModel):
    scenario: str = Field(description="A specific user behavior scenario to explore")
    hidden_edge_case: str = Field(description="A hidden edge case related to this scenario to watch out for")

class ExploratoryGuide(BaseModel):
    task: str = Field(default="exploratory_testing")
    risk_areas: List[RiskArea] = Field(description="List of potential risk areas in the feature")
    test_ideas: List[str] = Field(description="Creative ideas for exploratory testing")
    scenarios: List[ExplorableScenario] = Field(description="User behavior scenarios and edge cases")

# 5. Bug Report Generator
class BugReport(BaseModel):
    task: str = Field(default="bug_report")
    title: str = Field(description="Clear, concise title of the bug")
    description: str = Field(description="Detailed description of the bug and its impact")
    steps_to_reproduce: List[str] = Field(description="Ordered list of steps to reproduce the bug")
    expected_result: str = Field(description="What should have happened")
    actual_result: str = Field(description="What actually happened")
    severity: SeverityEnum = Field(description="Severity based on impact (Low, Medium, High)")
    priority: SeverityEnum = Field(description="Priority for fixing the bug (Low, Medium, High)")
