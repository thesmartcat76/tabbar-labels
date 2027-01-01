const head = document.head

function changelabel() {
  let newLabel = prompt("What do you want to change the label to?")
  head.title = newLabel
