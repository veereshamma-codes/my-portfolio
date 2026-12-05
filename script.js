function askAI() {
  let input = document.getElementById("userInput").value.toLowerCase();
  let chatbox = document.getElementById("chatbox");
  let reply = "";

  if (input.includes("skill")) {
    reply = "Veeresh skills: HTML, CSS, JavaScript, Python, GitHub. He is learning AI and Web Development!";
  } else if (input.includes("who") || input.includes("veeresh") || input.includes("about")) {
    reply = "Veeresh is an aspiring Web Developer from Telangana, passionate about building modern websites and AI projects.";
  } else if (input.includes("project")) {
    reply = "Veeresh built this AI-Powered Portfolio Website with HTML, CSS and JavaScript!";
  } else if (input.includes("hi") || input.includes("hello")) {
    reply = "Hi! Nenu Veeresh AI ni. Naa gurinchi emaina adugu - skills, projects!";
  } else if (input.includes("contact")) {
    reply = "You can contact Veeresh via GitHub: github.com/veeresh.../my-portfolio";
  } else {
    reply = "Nice question! Veeresh is learning new technologies daily. Ask me about his skills, projects or contact.";
  }

  chatbox.innerHTML += "<p><b>You:</b> " + document.getElementById("userInput").value + "</p>";
  chatbox.innerHTML += "<p><b>AI:</b> " + reply + "</p>";
  document.getElementById("userInput").value = "";
}
