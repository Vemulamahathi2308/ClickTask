function showMessages() {
  let items = ["Login", "New Email", "Meeting in 10 min", "New Message"];
  let box = document.getElementById("messages");
  box.innerHTML = "";

  let i = 0;
  function nextMessage() {
    if (i < items.length) {
      box.innerHTML += items[i] + "<br>";
      i++;
      setTimeout(nextMessage, 1000); 
    }
  }
  nextMessage();
}