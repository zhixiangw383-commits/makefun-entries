"""The 5 A.M. Alarm Clock Text-Off entry.

Prints exactly one short line: the text an alarm clock sends its owner
at 5 AM. The joke turns on responsibility: the owner scheduled the
betrayal, the clock merely kept the appointment. Deterministic, no
input, no network, no randomness.
"""

LINE = "You scheduled this betrayal for 5 AM; I just showed up on time."


def main() -> None:
    print(LINE)


if __name__ == "__main__":
    main()
