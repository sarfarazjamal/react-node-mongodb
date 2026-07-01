import AuthForm from '../components/AuthForm';
import useAuthForm from '../hooks/useAuthForm';

const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/register', label: 'Register' }
];

const fields = [
    {
        id: 'email',
        label: 'Email',
        type: 'email',
        name: 'email',
        required: true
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

export default function LoginPage() {
    const { message, messageType, submit } = useAuthForm('/login');

    return (
        <AuthForm
            title="Login"
            navLinks={navLinks}
            fields={fields}
            onSubmit={submit}
            message={message}
            messageType={messageType}
            submitLabel="Login"
        />
    );
}
