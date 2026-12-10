
// =====================================
// CLASS 11 INFORMATION PRACTICES
// TOTAL 100 QUESTIONS
// =====================================


// SECTION A: CHOOSE THE CORRECT ANSWER (40)

const mcq = [

{q:"Which part is known as the brain of a computer?",o:["RAM","CPU","Monitor","Keyboard"],a:"CPU"},
{q:"Which of the following is an input device?",o:["Printer","Monitor","Keyboard","Speaker"],a:"Keyboard"},
{q:"Which device is used to display output?",o:["Mouse","Monitor","Scanner","Microphone"],a:"Monitor"},
{q:"Which memory is volatile?",o:["ROM","Hard Disk","RAM","DVD"],a:"RAM"},
{q:"Which of the following is system software?",o:["MS Word","Operating System","Paint","Calculator"],a:"Operating System"},
{q:"Which software controls computer hardware?",o:["Compiler","Operating System","Browser","Editor"],a:"Operating System"},
{q:"Which is an example of secondary storage?",o:["RAM","Cache","Hard Disk","Register"],a:"Hard Disk"},
{q:"What is the full form of CPU?",o:["Central Processing Unit","Computer Processing Unit","Central Program Utility","Control Processing Unit"],a:"Central Processing Unit"},
{q:"Which device is used to print documents?",o:["Scanner","Printer","Mouse","Monitor"],a:"Printer"},
{q:"Which memory stores data permanently?",o:["RAM","Cache","ROM","Register"],a:"ROM"},

{q:"AI stands for:",o:["Automatic Internet","Artificial Intelligence","Advanced Information","Artificial Internet"],a:"Artificial Intelligence"},
{q:"Which technology is used in self-driving cars?",o:["Artificial Intelligence","Word Processing","HTML","Typing"],a:"Artificial Intelligence"},
{q:"IoT stands for:",o:["Internet of Things","Input of Technology","Internet of Technology","Information of Things"],a:"Internet of Things"},
{q:"Which of these is a wearable device?",o:["Desktop","Smartwatch","Printer","Scanner"],a:"Smartwatch"},
{q:"Cloud computing provides services through:",o:["Internet","Keyboard","Printer","CPU only"],a:"Internet"},
{q:"Which technology is used to create virtual environments?",o:["VR","SQL","HTML","DBMS"],a:"VR"},
{q:"Blockchain is mainly based on:",o:["Distributed ledger","Word processing","Image editing","Typing"],a:"Distributed ledger"},
{q:"Which of the following is an example of AI?",o:["Voice assistant","Keyboard","Mouse","Monitor"],a:"Voice assistant"},
{q:"3D printing creates objects in:",o:["Layers","Rows","Columns","Pages"],a:"Layers"},
{q:"Big Data refers to:",o:["Very large and complex data","Small files","Only images","Only text"],a:"Very large and complex data"},

{q:"Python is a:",o:["High-level language","Machine language","Low-level language","Assembly language"],a:"High-level language"},
{q:"Who developed Python?",o:["Dennis Ritchie","James Gosling","Guido van Rossum","Bjarne Stroustrup"],a:"Guido van Rossum"},
{q:"Python files have which extension?",o:[".html",".py",".css",".sql"],a:".py"},
{q:"Which symbol is used for comments in Python?",o:["//","#","/*","@"],a:"#"},
{q:"Which function is used to display output in Python?",o:["input()","print()","show()","display()"],a:"print()"},
{q:"Which function is used to take input?",o:["print()","input()","output()","readline()"],a:"input()"},
{q:"Which of the following is a valid variable name?",o:["2name","my-name","my_name","class"],a:"my_name"},
{q:"Which data type stores True or False?",o:["int","str","bool","float"],a:"bool"},
{q:"Which operator is used for exponentiation?",o:["*","//","**","%"],a:"**"},
{q:"Which function returns the data type of a variable?",o:["type()","len()","print()","input()"],a:"type()"},

{q:"Which brackets are used to create a list?",o:["()","{}","[]","<>"],a:"[]"},
{q:"Which brackets are used to create a dictionary?",o:["[]","{}","()","<>"],a:"{}"},
{q:"Are Python lists mutable?",o:["Yes","No","Sometimes only","None"],a:"Yes"},
{q:"Which function adds an element at the end of a list?",o:["insert()","append()","remove()","pop()"],a:"append()"},
{q:"Which function removes an element from a list?",o:["add()","append()","remove()","extend()"],a:"remove()"},
{q:"List indexing starts from:",o:["1","0","-2","10"],a:"0"},
{q:"Dictionary stores data in the form of:",o:["Rows","Key-value pairs","Only values","Only keys"],a:"Key-value pairs"},
{q:"Which method returns dictionary keys?",o:["values()","items()","keys()","get()"],a:"keys()"},
{q:"Which method returns dictionary values?",o:["keys()","values()","items()","clear()"],a:"values()"},
{q:"Which function returns the number of elements in a list?",o:["type()","len()","sum()","max()"],a:"len()"}

];


// SECTION B: FILL IN THE BLANKS (30)

const blanks = [

{q:"The ______ is known as the brain of the computer.",o:["CPU","RAM","Mouse","Printer"],a:"CPU"},
{q:"RAM stands for ______.",o:["Random Access Memory","Read Access Machine","Run Active Memory","Random Automatic Machine"],a:"Random Access Memory"},
{q:"The physical parts of a computer are called ______.",o:["Software","Hardware","Program","Data"],a:"Hardware"},
{q:"An operating system is a type of ______ software.",o:["System","Application","Gaming","Drawing"],a:"System"},
{q:"A ______ is used to enter text into a computer.",o:["Monitor","Keyboard","Printer","Speaker"],a:"Keyboard"},

{q:"AI stands for ______.",o:["Artificial Intelligence","Automatic Internet","Advanced Input","Artificial Information"],a:"Artificial Intelligence"},
{q:"IoT stands for Internet of ______.",o:["Technology","Things","Tools","Training"],a:"Things"},
{q:"Cloud computing uses the ______ to provide services.",o:["Internet","Keyboard","Mouse","Printer"],a:"Internet"},
{q:"VR stands for Virtual ______.",o:["Reality","Reading","Recording","Research"],a:"Reality"},
{q:"Blockchain is a type of distributed ______.",o:["Ledger","Keyboard","Monitor","Software"],a:"Ledger"},

{q:"Python was developed by ______.",o:["Guido van Rossum","Dennis Ritchie","James Gosling","Charles Babbage"],a:"Guido van Rossum"},
{q:"Python is a ______ level programming language.",o:["High","Low","Machine","Assembly"],a:"High"},
{q:"The extension of a Python file is ______.",o:[".py",".html",".css",".sql"],a:".py"},
{q:"The ______ function is used to display output in Python.",o:["print()","input()","type()","len()"],a:"print()"},
{q:"The ______ function is used to accept input from the user.",o:["print()","input()","sum()","type()"],a:"input()"},

{q:"A list is created using ______ brackets.",o:["Square","Curly","Round","Angle"],a:"Square"},
{q:"List indexing starts from ______.",o:["0","1","2","-1"],a:"0"},
{q:"The append() method adds an item at the ______ of a list.",o:["End","Beginning","Middle","Outside"],a:"End"},
{q:"A dictionary stores data in ______ pairs.",o:["Key-value","Row-column","Name-age only","Number-text"],a:"Key-value"},
{q:"The ______ method returns all keys of a dictionary.",o:["keys()","values()","items()","append()"],a:"keys()"},

{q:"DBMS stands for Database Management ______.",o:["System","Software","Structure","Service"],a:"System"},
{q:"A collection of related data is called a ______.",o:["Database","Program","Folder","File only"],a:"Database"},
{q:"A row in a database table is also called a ______.",o:["Record","Field","Column","Database"],a:"Record"},
{q:"A column in a table is also called a ______.",o:["Field","Record","Row","File"],a:"Field"},
{q:"A ______ key uniquely identifies each record in a table.",o:["Primary","Foreign","Duplicate","Secondary"],a:"Primary"},

{q:"SQL stands for Structured Query ______.",o:["Language","List","Logic","Link"],a:"Language"},
{q:"The ______ command is used to retrieve records from a table.",o:["SELECT","DELETE","INSERT","UPDATE"],a:"SELECT"},
{q:"The INSERT command is used to ______ records.",o:["Add","Delete","Display","Sort"],a:"Add"},
{q:"The ______ command is used to modify existing records.",o:["UPDATE","SELECT","CREATE","DROP"],a:"UPDATE"},
{q:"The WHERE clause is used to specify a ______.",o:["Condition","Database","Table","Column"],a:"Condition"}

];


// SECTION C: TRUE / FALSE (30)

const tf = [

{q:"CPU is known as the brain of the computer.",a:"True"},
{q:"Keyboard is an output device.",a:"False"},
{q:"RAM is volatile memory.",a:"True"},
{q:"ROM is temporary memory.",a:"False"},
{q:"A printer is an output device.",a:"True"},

{q:"Artificial Intelligence enables machines to perform intelligent tasks.",a:"True"},
{q:"IoT stands for Internet of Technology.",a:"False"},
{q:"Cloud computing uses internet-based services.",a:"True"},
{q:"VR stands for Virtual Reality.",a:"True"},
{q:"Blockchain is a distributed ledger technology.",a:"True"},

{q:"Python is a high-level programming language.",a:"True"},
{q:"Python was developed by Dennis Ritchie.",a:"False"},
{q:"The extension of Python files is .py.",a:"True"},
{q:"The print() function is used to take input.",a:"False"},
{q:"Python is a case-sensitive language.",a:"True"},

{q:"Python lists are mutable.",a:"True"},
{q:"List indexing starts from 1.",a:"False"},
{q:"A dictionary stores key-value pairs.",a:"True"},
{q:"Dictionary keys should be unique.",a:"True"},
{q:"The append() method adds an item to a list.",a:"True"},

{q:"DBMS stands for Database Management System.",a:"True"},
{q:"A database stores related data.",a:"True"},
{q:"A primary key can contain duplicate values.",a:"False"},
{q:"A table consists of rows and columns.",a:"True"},
{q:"A record represents a row in a table.",a:"True"},

{q:"SQL is used to manage relational databases.",a:"True"},
{q:"SELECT command is used to delete records.",a:"False"},
{q:"INSERT command adds new records to a table.",a:"True"},
{q:"WHERE clause is used to apply conditions.",a:"True"},
{q:"ORDER BY is used to sort query results.",a:"True"}

];


// =====================================
// DISPLAY QUESTIONS
// =====================================

const quiz = document.getElementById("quiz");

function showSection(title, questions, type, start) {

    const heading = document.createElement("h2");
    heading.className = "section-title";
    heading.textContent = title;

    quiz.appendChild(heading);

    questions.forEach((item, index) => {

        const number = start + index;

        const div = document.createElement("div");
        div.className = "question";
        div.id = "question" + number;

        const questionText = document.createElement("p");
        questionText.textContent = number + ". " + item.q;

        div.appendChild(questionText);

        // Fill in the blanks
        if (type === "blank") {

            const select = document.createElement("select");
            select.id = "answer" + number;

            const firstOption = document.createElement("option");
            firstOption.value = "";
            firstOption.textContent = "-- Select Answer --";

            select.appendChild(firstOption);

            item.o.forEach(option => {

                const optionElement = document.createElement("option");

                optionElement.value = option;
                optionElement.textContent = option;

                select.appendChild(optionElement);

            });

            div.appendChild(select);

        } else {

            // MCQ and True/False
            const options = type === "mcq"
                ? item.o
                : ["True", "False"];

            options.forEach(option => {

                const label = document.createElement("label");
                label.className = "option";

                const radio = document.createElement("input");

                radio.type = "radio";
                radio.name = "q" + number;
                radio.value = option;

                label.appendChild(radio);
                label.appendChild(document.createTextNode(" " + option));

                div.appendChild(label);

            });
        }

        quiz.appendChild(div);

    });
}


// Display all three sections

showSection("SECTION A: CHOOSE THE CORRECT ANSWER", mcq, "mcq", 1);

showSection("SECTION B: FILL IN THE BLANKS", blanks, "blank", 41);

showSection("SECTION C: TRUE / FALSE", tf, "tf", 71);


// =====================================
// SUBMIT TEST
// =====================================

function submitTest() {

    const name = document.getElementById("studentName").value.trim();

    const studentClass = document.getElementById("studentClass").value.trim();

    if (name === "" || studentClass === "") {

        alert("Please enter Student Name and Class!");

        return;
    }

    if (!confirm("Are you sure you want to submit the test?")) {

        return;
    }

    let score = 0;
    let attempted = 0;


    // Function to check each section

    function checkQuestions(questions, type, start) {

        questions.forEach((item, index) => {

            const number = start + index;

            const questionDiv = document.getElementById("question" + number);

            let selectedAnswer = "";


            // Get selected answer

            if (type === "blank") {

                const selectBox = document.getElementById("answer" + number);

                if (selectBox) {
                    selectedAnswer = selectBox.value;
                }

            } else {

                const selectedOption = document.querySelector(
                    'input[name="q' + number + '"]:checked'
                );

                if (selectedOption) {
                    selectedAnswer = selectedOption.value;
                }

            }


            // Check correct answer

            const isCorrect = selectedAnswer === item.a;

            if (selectedAnswer !== "") {
                attempted++;
            }

            if (isCorrect) {

                score++;

                questionDiv.classList.add("correct");

            } else {

                questionDiv.classList.add("wrong");

            }


            // Display student's answer and correct answer

            const answerBox = document.createElement("div");

            answerBox.className = "answer";


            const yourAnswer = document.createElement("p");

            yourAnswer.className = "your-answer";

            yourAnswer.textContent = "Your Answer: " +
                (selectedAnswer || "Not Attempted");


            const correctAnswer = document.createElement("p");

            correctAnswer.className = "correct-answer";

            correctAnswer.textContent = "Correct Answer: " + item.a;


            answerBox.appendChild(yourAnswer);

            answerBox.appendChild(correctAnswer);


            // Add answer below the question

            questionDiv.appendChild(answerBox);

        });

    }


    // Check all questions

    checkQuestions(mcq, "mcq", 1);

    checkQuestions(blanks, "blank", 41);

    checkQuestions(tf, "tf", 71);


    // Calculate percentage

    const percentage = (score / 100) * 100;


    // Show final result

    const result = document.getElementById("result");

    result.innerHTML = `

        <h2>TEST RESULT</h2>

        <h3>Student Name: ${escapeHTML(name)}</h3>

        <h3>Class: ${escapeHTML(studentClass)}</h3>

        <hr>

        <h2>Obtained Marks: ${score} / 100</h2>

        <h3>Percentage: ${percentage}%</h3>

        <h3>Attempted: ${attempted} / 100</h3>

        <h3>Correct Answers: ${score}</h3>

        <h3>Wrong / Not Attempted: ${100 - score}</h3>

    `;

    result.style.display = "block";


    // Disable all options after submission

    document.querySelectorAll("input, select").forEach(element => {

        element.disabled = true;

    });


    // Hide submit button

    document.getElementById("submitBtn").style.display = "none";


    // Show restart button

    document.getElementById("restartBtn").style.display = "block";


    // Scroll to result

    result.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

}


// =====================================
// ESCAPE HTML
// =====================================

function escapeHTML(value) {

    return value.replace(/[&<>"']/g, function(char) {

        const characters = {

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"

        };

        return characters[char];

    });

}
