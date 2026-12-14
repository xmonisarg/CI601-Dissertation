const tabs = document.querySelectorAll(".topic-tab");
const topics = document.querySelectorAll(".topic");

// Switch topics: hide all, show the chosen one
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    topics.forEach(t => t.hidden = true);
    tabs.forEach(b => b.classList.remove("active"));

    const topic = document.getElementById("topic-" + tab.dataset.topic);
    topic.hidden = false;
    tab.classList.add("active");

    // start the new topic with all cards face up
    topic.querySelectorAll(".flip-card").forEach(c => c.classList.remove("flipped"));
  });
});

// Flip cards on click, or Enter / Space when focused
document.querySelectorAll(".flip-card").forEach(card => {
  card.addEventListener("click", () => card.classList.toggle("flipped"));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      card.classList.toggle("flipped");
    }
  });
});