import './NavbarItem.scss'
function NavBarItem({title,icon,isActive = false,onClick}) {
    const itemClassName = `navbar-item ${isActive && 'is-active'}`
    const iconClassName = `navbar-item__icon ${icon}`
    return ( 
        <li className={itemClassName} onClick={onClick}>
            <a title={title}>
                <i className={iconClassName}></i>
                <span>{title}</span>
            </a>
        </li>
    );
}

export default NavBarItem;