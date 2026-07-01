import { useState } from 'react';

const SUCCESS_MESSAGES = ['USER SAVED', 'USER WAS ABLE TO LOGIN'];

export default function useAuthForm(endpoint) {
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');

    const submit = async (credentials) => {
        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                },
                body: JSON.stringify(credentials)
            });

            const text = await response.text();

            setMessage(text);
            setMessageType(SUCCESS_MESSAGES.includes(text) ? 'success' : 'error');
        } catch (error) {
            setMessage('Unable to connect');
            setMessageType('error');
        }
    };

    return { message, messageType, submit };
}
