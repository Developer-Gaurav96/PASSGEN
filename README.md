# PASSGEN

A password and passphrase generator can be created using this web-based app. Users can decide the desired length and type(s) of characters that a password should include and can also generate passphrases using randomly selected words.

## Aim

My aim was to create an easy to use password generation web-app. To do so, I researched how to use Python alongside HTML, CSS and JavaScript.

## Application Preview

![PASSGEN working screenshot](assets/passgen_screenshot.png)

## Design process

Python, HTML, CSS and JavaScript were all used in my design process. Below is how I applied these:

- [Flask](https://github.com/pallets/flask): For creating URL links and allowing communication between an apps frontend and backend.
- Python: Used for password and passphrase creation. It was also used for validating data and for general app operation.
- [Secrets](https://docs.python.org/3/library/secrets.html): For secure password production and for selecting random words for passphrases.
- HTML: To structure my app.
- CSS: To add style to my app. Responsive design was also added. Dark and light themes were also added using CSS.
- JavaScript: Added interactivity such as switching themes and copying passwords.

## Functionality

Create random passwords of between 8 and 64 characters in length.

Select whether to include uppercase and/or lowercase letters, numbers and/or symbols in passwords.

Create passphrases made up of 3, 4, 5 or 6 randomly selected words.

Show users the strength of their password, based on its length and constituent characters.

Enable users to copy passwords and/or passphrases to their clipboard.

Enable users to switch between light and dark themes.

Ensure that a users preferred theme is continuously saved and automatically applied every time the app is opened.

Enable users to operate my app on both desktop and mobile devices.

Validate data and offer suitable feedback for invalid data selections.

## Would you like to try out my application?

Access the application at: https://passgen-fu4e.onrender.com

Yes, I can run PASSGen on my computer.

Before starting, make sure that you have Python 3 and pip installed.

**1. Clone the repo**

```bash
git clone https://github.com/Developer-Gaurav96/PASSGEN.git

cd PASSGEN
```

**2. Create a virtual environment**

```bash
python -m venv .venv
```

**3. Activate your virtual environment**

On Linux and macOS:

```bash
source .venv/bin/activate
```

On Windows:

```powershell
.venv\Scripts\activate
```

**4. Install required libraries**

```bash
pip install -r requirements.txt
```

**5. Run PASSGEN**

```bash
python app.py
```

Open a web-browser and go to:

```text
http://127.0.0.1:5000
```

## What I learnt

During my design of PASSGen I continued to develop my understanding of Python and Flask. Specifically, I learnt more about how web-apps communicate between their frontend and backend.

I researched and learnt how to apply the Python secrets module to generate passwords and select random words (for passphrases). I also developed my data validation skills as well as my ability to handle and respond to JSON in order to allow communication between Flask and JavaScript.

Concerning the frontend, I developed my knowledge of JavaScript including how to copy data and apply CSS. I also learnt how to create responsive designs and make use of local storage to save a users preferred theme.

Creating a secure and versatile password generation tool presented some of the most challenging sections of my project. Moreover, by designing the theme switcher and ensuring that my app was responsive I gained a greater understanding of how various components can be integrated in a web-app.

## AI information

I used ChatGPT during my design process. This was for both extending my understanding of programming and researching and reflecting on potential solutions to problems. Having analysed the advice given by ChatGPT, I amended this where necessary and then tested it. I was then able to apply this to my project.

---

Learning... and building! :D
