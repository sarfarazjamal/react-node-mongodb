import Button from './Button';
import FormField from './FormField';
import Message from './Message';
import PageNav from './PageNav';

export default function AuthForm({
    title,
    navLinks,
    fields,
    onSubmit,
    message,
    messageType,
    submitLabel
}) {
    const handleSubmit = (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        onSubmit(Object.fromEntries(formData.entries()));
    };

    return (
        <>
            <h1>{title}</h1>
            <PageNav links={navLinks} />
            <Message text={message} type={messageType} />
            <form onSubmit={handleSubmit}>
                {fields.map((field) => (
                    <FormField key={field.name} {...field} />
                ))}
                <Button>{submitLabel}</Button>
            </form>
        </>
    );
}
