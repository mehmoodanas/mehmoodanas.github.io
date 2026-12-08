"""Menu-driven app with PDF export. Run: python menu_app.py"""
import random
import string
from datetime import datetime

from pdf_template import (save_pdf, space, start_pdf, write_heading,
                          write_line, write_result)

PDF_FILE = "Menu_App_Results.pdf"
saved_results = []  # every result the user chose to keep
last_inputs = []    # inputs of the task that is running


def ask(question):
    """Ask for input and remember it for the PDF."""
    value = input(question)
    last_inputs.append(f"{question}{value}")
    return value


def ask_number(question):
    """Ask until the user types a number."""
    while True:
        value = input(question)
        try:
            number = float(value)
            last_inputs.append(f"{question}{value}")
            return int(number) if number.is_integer() else number
        except ValueError:
            print("Please type a number.")


def ask_whole(question):
    """Ask until the user types a whole number."""
    while True:
        number = ask_number(question)
        if isinstance(number, int):
            return number
        last_inputs.pop()
        print("Please type a whole number.")


def first_last():
    text = ask("Enter a string: ")
    if not text:
        return "The string is empty"
    return f"First: {text[0]}, Last: {text[-1]}"


def reverse_string():
    return ask("Enter a string: ")[::-1]


def every_third():
    return ask("Enter a string: ")[2::3]


def remove_two():
    return ask("Enter a string: ")[2:-2]


def middle_three(text):
    """Return the middle three characters of a string."""
    if len(text) < 3:
        return "The string needs at least 3 characters"
    start = len(text) // 2 - 1
    return text[start:start + 3]


def middle_task():
    return middle_three(ask("Enter a string: "))


def second_low_high():
    text = ask("Enter numbers separated by spaces: ")
    try:
        numbers = sorted(set(float(x) for x in text.split()))
    except ValueError:
        return "Please use numbers only"
    if len(numbers) < 2:
        return "Enter at least 2 different numbers"
    return f"Second lowest: {numbers[1]:g}, Second highest: {numbers[-2]:g}"


def string_length():
    return f"Length: {len(ask('Enter a string: '))}"


def ten_values():
    values = [ask_number(f"Value {i}: ") for i in range(1, 11)]
    return f"Highest: {max(values)}, Lowest: {min(values)}"


def diamond():
    n = ask_whole("Number of rows in the top half: ")
    lines = []
    for i in range(1, n + 1):
        lines.append(" " * (n - i) + "*" * (2 * i - 1))
    for i in range(n - 1, 0, -1):
        lines.append(" " * (n - i) + "*" * (2 * i - 1))
    return "\n".join(lines)


def table_of_number():
    n = ask_number("Enter a number: ")
    return "\n".join(f"{n} x {i} = {n * i}" for i in range(1, 11))


def rectangle_area():
    length = ask_number("Length: ")
    width = ask_number("Width: ")
    if length <= 0 or width <= 0:
        return "Length and width must be more than 0"
    return f"Area: {length * width}"


def is_prime(number):
    """Return True if the number is prime."""
    if number < 2:
        return False
    for i in range(2, int(number ** 0.5) + 1):
        if number % i == 0:
            return False
    return True


def prime_task():
    n = ask_whole("Enter a whole number: ")
    return f"{n} is prime" if is_prime(n) else f"{n} is not prime"


def calculator():
    a = ask_number("First number: ")
    operator = ask("Operator (+ - * /): ")
    b = ask_number("Second number: ")
    if operator == "+":
        return a + b
    if operator == "-":
        return a - b
    if operator == "*":
        return a * b
    if operator == "/":
        return "Cannot divide by zero" if b == 0 else a / b
    return "Unknown operator"


def random_password():
    length = ask_whole("Password length: ")
    if length < 4:
        return "Use a length of 4 or more"
    characters = string.ascii_letters + string.digits + "!@#$%&*"
    return "".join(random.choice(characters) for _ in range(length))


def convert_temperature():
    unit = ask("Convert from C or F: ").upper()
    value = ask_number("Temperature: ")
    if unit == "C":
        return f"{value} C = {value * 9 / 5 + 32:.2f} F"
    if unit == "F":
        return f"{value} F = {(value - 32) * 5 / 9:.2f} C"
    return "Please choose C or F"


def word_frequency():
    text = ask("Enter a text: ").lower()
    counts = {}
    for word in text.split():
        word = word.strip(string.punctuation)
        if word:
            counts[word] = counts.get(word, 0) + 1
    return "\n".join(f"{word}: {count}" for word, count in counts.items()) or "No words"


def two_decimals():
    return f"{ask_number('Enter a number: '):.2f}"


def names_table():
    count = ask_whole("How many people: ")
    rows = [f"{'Name':<15}{'Age':>5}", "-" * 20]
    for i in range(1, count + 1):
        name = ask(f"Name {i}: ")
        age = ask_whole(f"Age {i}: ")
        rows.append(f"{name:<15}{age:>5}")
    return "\n".join(rows)


def greeting():
    name = ask("Your name: ")
    age = ask_whole("Your age: ")
    return f"Hello {name}, you are {age} years old."


def comma_number():
    return f"{ask_number('Enter a large number: '):,}"


def convert_date():
    text = ask("Date (YYYY-MM-DD): ")
    try:
        day = datetime.strptime(text, "%Y-%m-%d")
    except ValueError:
        return "Wrong date format"
    return f"{day:%B} {day.day}, {day.year}"


def table_for_loop():
    n = ask_whole("Enter a number: ")
    lines = []
    for i in range(1, 11):
        lines.append(f"{n} x {i} = {n * i}")
    return "\n".join(lines)


def first_divisible():
    start = ask_whole("Start of range: ")
    end = ask_whole("End of range: ")
    divisor = ask_whole("Divisor: ")
    if divisor == 0:
        return "Divisor cannot be 0"
    number = start
    while number <= end:
        if number % divisor == 0:
            return f"First number divisible by {divisor}: {number}"
        number += 1
    return "No number found in this range"


TASKS = [
    ("First and last characters of a string", first_last),
    ("Reverse a string using slicing", reverse_string),
    ("Every third character", every_third),
    ("Remove first two and last two characters", remove_two),
    ("Middle three characters", middle_task),
    ("Second lowest and second highest numbers", second_low_high),
    ("Length of a string", string_length),
    ("Highest and lowest of 10 values", ten_values),
    ("Diamond pattern", diamond),
    ("Multiplication table", table_of_number),
    ("Area of a rectangle", rectangle_area),
    ("Check if a number is prime", prime_task),
    ("Simple calculator", calculator),
    ("Random password", random_password),
    ("Celsius and Fahrenheit converter", convert_temperature),
    ("Word frequency", word_frequency),
    ("Float with two decimals", two_decimals),
    ("Table of names and ages", names_table),
    ("Greeting with f-string", greeting),
    ("Number with comma separators", comma_number),
    ("Convert date to Month Day, Year", convert_date),
    ("Multiplication table 1 to 10 (for loop)", table_for_loop),
    ("First divisible number (while loop)", first_divisible),
]


def export_pdf():
    """Write all saved results to the PDF file."""
    start_pdf(PDF_FILE, "Menu-Driven App Results")
    for name, inputs, result in saved_results:
        write_heading(name)
        write_line("Inputs:", bold=True)
        for line in inputs:
            write_line(line)
        write_line("Result:", bold=True)
        write_result("", result)
        space(12)
    save_pdf()


def main():
    while True:
        print("\n----- MENU -----")
        for number, (name, _) in enumerate(TASKS, start=1):
            print(f"{number}. {name}")
        print("24. Exit")

        choice = input("Please select which task you want to run: ").strip()
        if choice == "24":
            print("Goodbye!")
            break
        if not choice.isdigit() or not 1 <= int(choice) <= len(TASKS):
            print("Please choose a number from 1 to 24.")
            continue

        name, task = TASKS[int(choice) - 1]
        last_inputs.clear()
        result = str(task())
        print(f"\nResult:\n{result}")

        if input("Do you want to store the result in a PDF? (yes/no): ").strip().lower() == "yes":
            saved_results.append((f"Task {choice}: {name}", list(last_inputs), result))
            export_pdf()


if __name__ == "__main__":
    main()
