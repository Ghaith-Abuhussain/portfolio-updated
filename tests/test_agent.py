import unittest

from agent import Agent, ToolCall


class AgentTests(unittest.TestCase):
    def test_agent_can_create_summary(self):
        agent = Agent()
        result = agent.run("Summarize the project goals for a startup founder.")

        self.assertIsInstance(result, str)
        self.assertGreater(len(result), 20)
        self.assertTrue("startup" in result.lower() or "project" in result.lower())

    def test_tool_call_representation(self):
        tool_call = ToolCall(name="search", arguments={"query": "portfolio"})

        self.assertEqual(tool_call.name, "search")
        self.assertEqual(tool_call.arguments, {"query": "portfolio"})


if __name__ == "__main__":
    unittest.main()
