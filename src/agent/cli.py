from __future__ import annotations

import argparse

from .core import Agent


def main() -> None:
    parser = argparse.ArgumentParser(description="Run the portfolio agent")
    parser.add_argument("prompt", nargs="?", default="Summarize the project goals for a startup founder.")
    args = parser.parse_args()

    agent = Agent()
    print(agent.run(args.prompt))


if __name__ == "__main__":
    main()
