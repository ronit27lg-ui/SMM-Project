// Function to load HTML components into placeholders
async function loadComponent(elementId, filePath) {
    try {
        const response = await fetch(filePath);
        if (response.ok) {
            const content = await response.text();
            document.getElementById(elementId).innerHTML = content;
        }
    } catch (error) {
        console.error(`Error loading ${filePath}:`, error);
    }
}

// Execute when the page loads
window.onload = () => {
    loadComponent('universal-header', 'header.html');
    loadComponent('universal-footer', 'footer.html');
};