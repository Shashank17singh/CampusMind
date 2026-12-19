"""Shared validation for class and department fields."""

from typing import Annotated

from pydantic import Field

DepartmentField = Annotated[str, Field(max_length=50)]
SemesterField = Annotated[int, Field(ge=1, le=8)]
SectionField = Annotated[str, Field(max_length=20)]
