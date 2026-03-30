// 1. Configuration 
const API_URL = 'https://jsonplaceholder.typicode.com/users'; 
const contactForm = document.getElementById('contactForm');
const contactList = document.getElementById('contactList');

// 2. ADD CONTACT
const addContactToDOM = (contact) => {
    const div = document.createElement('div');
    div.className = 'contact-item';
    div.innerHTML = `
        <div>
            <strong>${contact.name}</strong><br>
            <small>${contact.phone || 'No Number'}</small>
        </div>
        <button class="delete-btn" onclick="deleteContact(${contact.id}, this.parentElement)">Delete</button>
    `;
    contactList.prepend(div);
};

// 3. FETCH DATA
const fetchContacts = async () => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Fetch failed");
        
        const contacts = await response.json();
        contactList.innerHTML = ''; // Loading text-ah clear pannum
        
        // Starting-ku oru 5-10 contacts mattum eduthukalam
        contacts.slice(0, 8).forEach(contact => addContactToDOM(contact));
    } catch (error) {
        console.error("Error fetching:", error);
        contactList.innerHTML = `<p style="color:red">Failed to load contacts!</p>`;
    }
};

// 4. POST NEW CONTACT
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault(); 
    
    // Value read pannurathu inga thaan
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');

    const newContactData = {
        name: nameInput.value,
        phone: phoneInput.value
    };

    //VALIDATION
    if (!newContactData.name || !newContactData.phone) {
        alert("Fill The Two Fields!");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            body: JSON.stringify(newContactData),
            headers: { 'Content-type': 'application/json' }
        });
        
        const savedContact = await response.json();
        
        // Mock API eppovume ore ID thaan tharum, 
        // UI-la unique-ah theriya Date.now() use pannalam.
        addContactToDOM({
            ...savedContact,
            id: Date.now() 
        });

        contactForm.reset(); // Input-ah clear pannum
        
    } catch (error) {
        console.error("Submit Error:", error);
    }
}); 

// 5. DELETE CONATCT
const deleteContact = async (id, element) => {
    try {
        // Server-ku delete request anupuroom
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        
        // API success aanathum UI-la irunthu element-ah remove pannuvom
        element.remove(); 
    } catch (error) {
        console.error("Delete Error:", error);
        alert("Delete panna mudiyala!");
    }
};


fetchContacts();