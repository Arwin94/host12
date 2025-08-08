function changeColor() {
    const colors = ['#ff9999', '#ccffcc', '#99ccff', '#ffff99', '#d3bfff'];
    const randomIndex = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor = colors[randomIndex];
}
