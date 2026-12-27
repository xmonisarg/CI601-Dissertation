(() => {
    const tabs = document.querySelectorAll(".quiz-topic");
    const topics = document.querySelectorAll(".quiz");

    // Quiz questions
    const quizdata = {
        basics: [
            {
                question: "What is the main purpose of a firewall in cybersecurity?",
                options: [
                    "To encrypt data",
                    "To monitor network traffic",
                    "To block unauthorized access",
                    "To store passwords"
                ],
                answer: "To block unauthorized access"
            }

            // more questions to be added
        ],

        network: [
            {
                question: "What is the primary function of a router in a network?",
                options: [
                    "To store data",
                    "To forward data packets",
                    "To encrypt data",
                    "To monitor network traffic"
                ],
                answer: "To forward data packets"
            }
        ],

        online: [
            // Questions to be added
        ]
    };

    // Display the first question for the selected topic
    function displayQuestion(topicName) {
        const topic = document.getElementById(topicName);

        const question = topic.querySelector(".quiz-question");
        const options = topic.querySelector(".quiz-options");

        // Get the first question
        const firstQuestion = quizdata[topicName][0];

        if (!firstQuestion) {
            question.textContent = "No questions available yet.";
            options.innerHTML = "";
            return;
        }

        // Display the question
        question.textContent = firstQuestion.question;

        // Display the answer options
        options.innerHTML = "";

        firstQuestion.options.forEach(option => {
            const button = document.createElement("button");

            button.textContent = option;
            button.classList.add("quiz-option");

            options.appendChild(button);
        });
    }

    // Switch topics and show the selected quiz
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {

            // Hide all quizzes
            topics.forEach(t => {
                t.hidden = true;
            });

            // Remove active class from all tabs
            tabs.forEach(b => {
                b.classList.remove("active");
            });

            // Show selected quiz
            const topic = document.getElementById(tab.dataset.topic);
            topic.hidden = false;

            // Set active tab
            tab.classList.add("active");

            // Display the first question
            displayQuestion(tab.dataset.topic);
        });
    });

    // Hides all the topics of the quizzes on load
    tabs.forEach(tab => tab.classList.remove("active"));
    topics.forEach(topic => {
        topic.hidden = true;
    });

    // Add a Close button to each quiz
    topics.forEach(topic => {
        const closeButton = document.createElement("button");

        closeButton.type = "button";
        closeButton.textContent = "Close";
        closeButton.classList.add("quiz-close");

        closeButton.addEventListener("click", () => {
            topic.hidden = true;
            tabs.forEach(tab => tab.classList.remove("active"));
        });

        topic.appendChild(closeButton);
    });
})();
