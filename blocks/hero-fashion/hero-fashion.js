export default function decorate(block) {
  // Get the content div (second child > inner div contains h1, p, and buttons)
  const contentWrapper = block.querySelector('div:nth-child(2) > div');

  // Wrap buttons in a button-container div
  if (contentWrapper) {
    const buttons = contentWrapper.querySelectorAll('a');
    if (buttons.length > 0) {
      const buttonContainer = document.createElement('div');
      buttonContainer.className = 'button-container';

      // Move button paragraphs into container
      buttons.forEach(button => {
        const buttonParagraph = button.closest('p');
        if (buttonParagraph) {
          buttonContainer.appendChild(buttonParagraph);
        }
      });

      contentWrapper.appendChild(buttonContainer);
    }
  }

  // Check if there's a columns-images block as the next sibling
  const nextSibling = block.nextElementSibling;
  if (nextSibling && nextSibling.classList.contains('columns-images')) {
    // Create image wrapper
    const imageWrapper = document.createElement('div');
    imageWrapper.className = 'image-wrapper';

    // Get all images from columns-images
    const images = nextSibling.querySelectorAll('img');
    images.forEach(img => {
      const imgContainer = document.createElement('div');
      imgContainer.appendChild(img.cloneNode(true));
      imageWrapper.appendChild(imgContainer);
    });

    // Append to hero block
    block.appendChild(imageWrapper);

    // Hide the original columns-images block
    nextSibling.style.display = 'none';
  }
}
