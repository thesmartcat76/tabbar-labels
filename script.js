const head = document.head
const defaultTitle = "Tabbar labels"

function changelabel() {
  let newLabel = prompt("What do you want to change the label to?")
  if (newLabel) {
    head.title = newLabel
  } else {
    head.title = defaultTitle
  }
}
