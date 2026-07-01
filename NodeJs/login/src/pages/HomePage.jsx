import NavLink from '../components/NavLink';

export default function HomePage() {
    return (
        <>
            <h1>Login App</h1>
            <p>Choose an action:</p>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
        </>
    );
}
