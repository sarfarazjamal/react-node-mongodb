import NavLink from './NavLink';

export default function PageNav({ links }) {
    return (
        <p>
            {links.map((link, index) => (
                <span key={link.to}>
                    {index > 0 && ' | '}
                    <NavLink to={link.to}>{link.label}</NavLink>
                </span>
            ))}
        </p>
    );
}
