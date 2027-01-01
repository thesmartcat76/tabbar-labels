const defaultTitle = "Tabbar labels"

function changelabel() {
  let newLabel = prompt("What do you want to change the label to?")
  if (newLabel) {
    document.title = newLabel
  } else {
    document.title = defaultTitle
  }
}
