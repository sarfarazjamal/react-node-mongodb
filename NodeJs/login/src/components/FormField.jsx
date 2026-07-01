export default function FormField({
    id,
    label,
    type = 'text',
    name,
    required = false,
    minLength
}) {
    return (
        <>
            <label htmlFor={id}>{label}</label>
            <input
                type={type}
                id={id}
                name={name}
                required={required}
                minLength={minLength}
            />
        </>
    );
}
