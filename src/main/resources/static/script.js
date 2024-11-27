document.addEventListener('DOMContentLoaded', () => {
    console.log('JavaScript geladen!'); // Testausgabe

    const form = document.getElementById('userForm');
    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        console.log('Formular-Submit wurde verhindert!');
        await submitUser();
    });
});

async function submitUser() {
    const username = document.getElementById('username').value;
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;

    const userData = {
        username: username,
        firstName: firstName,
        lastName: lastName
    };

    console.log('JSON-Daten:', JSON.stringify(userData));

    try {
        const response = await fetch('/api/users/add', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        console.log('Antwortstatus:', response.status);

        if (response.ok) {
            const result = await response.json();
            console.log('Erfolg:', result);
        } else {
            const error = await response.json();
            console.log('Fehler:', error);
        }
    } catch (err) {
        console.error('Netzwerkfehler:', err);
    }
}
