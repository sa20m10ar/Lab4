function addDiv(clickedDiv) {
  // Get the container element
  const container = document.querySelector(".container");

  // Create a copy of the clicked div
  const newDiv = clickedDiv.cloneNode(true);

  // Make the original div not clickable
  clickedDiv.removeAttribute("onclick");

  // Add the new, clickable div to the end of the container
  container.appendChild(newDiv);
}
function addDiv(clickedDiv) {
  const container = document.querySelector(".container");
  const newDiv = clickedDiv.cloneNode(true);
  clickedDiv.removeAttribute("onclick");

  // Determine the color and set a lighter background
  if (clickedDiv.classList.contains("red")) {
    clickedDiv.style.backgroundColor = "#ffdddd"; // Lighter red
  } else if (clickedDiv.classList.contains("green")) {
    clickedDiv.style.backgroundColor = "#ddffdd"; // Lighter green
  } else if (clickedDiv.classList.contains("blue")) {
    clickedDiv.style.backgroundColor = "#ddddff"; // Lighter blue
  }

  container.appendChild(newDiv);
}
