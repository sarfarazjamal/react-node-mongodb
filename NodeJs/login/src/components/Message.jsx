export default function Message({ text, type }) {
    if (!text) {
        return null;
    }

    return (
        <div className={`message ${type}`}>
            {text}
        </div>
    );
}
