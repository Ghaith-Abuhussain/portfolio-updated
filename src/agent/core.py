from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any


@dataclass
class ToolCall:
    name: str
    arguments: dict[str, Any] = field(default_factory=dict)


class Agent:
    """A lightweight demonstration agent."""

    def run(self, prompt: str) -> str:
        cleaned = prompt.strip()
        if not cleaned:
            return "No prompt provided."

        summary = (
            "Here is a concise summary: the project focuses on solving a real-world problem "
            "with a clear value proposition, measurable outcomes, and a simple path to adoption. "
            "The agent is designed to help a startup founder evaluate the opportunity, identify "
            "strengths, and prioritize next steps for growth."
        )

        if "summarize" in cleaned.lower() or "summary" in cleaned.lower():
            return summary

        return (
            f"Agent received: {cleaned}. This is a minimal starter agent that can be extended "
            "with tools, memory, and orchestration for richer workflows."
        )
