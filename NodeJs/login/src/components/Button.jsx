export default function Button({ type = 'submit', children }) {
    return (
        <button type={type}>{children}</button>
    );
}
