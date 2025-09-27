document.addEventListener('DOMContentLoaded', function() {
    const parts = document.querySelectorAll('.car-part');
    const dropZones = document.querySelectorAll('.drop-zone');
    const message = document.getElementById('message');
    
    // Correct part for each drop zone
    const correctParts = {
        'engine-zone': 'engine',
        'wheels-zone': 'wheels',
        'body-zone': 'body',
        'roof-zone': 'roof'
    };
    
    let draggedPart = null;
    
    // Add event listeners for drag events on parts
    parts.forEach(part => {
        part.addEventListener('dragstart', function() {
            draggedPart = this;
            setTimeout(() => {
                this.classList.add('dragging');
            }, 0);
        });
        
        part.addEventListener('dragend', function() {
            this.classList.remove('dragging');
        });
    });
    
    // Add event listeners for drop zones
    dropZones.forEach(zone => {
        zone.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('highlight');
        });
        
        zone.addEventListener('dragleave', function() {
            this.classList.remove('highlight');
        });
        
        zone.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('highlight');
            
            if (draggedPart) {
                // Check if the part is correct for this zone
                const partId = draggedPart.id;
                const zoneId = this.id;
                
                if (correctParts[zoneId] === partId) {
                    // Correct part
                    this.innerHTML = '';
                    this.appendChild(draggedPart);
                    this.classList.add('correct');
                    showMessage('Correct! Great job!', 'success');
                    
                    // Check if all parts are in correct places
                    checkCompletion();
                } else {
                    // Wrong part
                    showMessage('Oops! That part doesn\'t go there. Try again!');
                }
            }
        });
    });
    
    function showMessage(text, type = '') {
        message.textContent = text;
        message.className = 'message';
        if (type) {
            message.classList.add(type);
        }
        
        // Hide message after 3 seconds
        setTimeout(() => {
            message.textContent = '';
            message.className = 'message';
        }, 3000);
    }
    
    function checkCompletion() {
        const allCorrect = Array.from(dropZones).every(zone => {
            return zone.classList.contains('correct');
        });
        
        if (allCorrect) {
            showMessage('Congratulations! You built the car!', 'success');
        }
    }
});