import AuthForm from '../components/AuthForm';
import useAuthForm from '../hooks/useAuthForm';

const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/login', label: 'Login' }
];

const fields = [
    {
        id: 'email',
        label: 'Email',
        type: 'email',
        name: 'email',
        required: true,
        minLength: 3
    },
    {
        id: 'password',
        label: 'Password',
        type: 'password',
        name: 'password',
        required: true,
        minLength: 5
    }
];

export default function RegisterPage() {
    const { message, messageType, submit } = useAuthForm('/register');

    return (
        <AuthForm
            title="Register"
            navLinks={navLinks}
            fields={fields}
            onSubmit={submit}
            message={message}
            messageType={messageType}
            submitLabel="Register"
        />
    );
}
