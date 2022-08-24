import { navBarList } from './navBarList.js';
import NavbarItem from './NavbarItem';
import { Link } from 'react-router-dom';
function NavbarList(props) {
    const handleClick = (e) => {
        const itemActive = document.querySelector('.navbar-item.is-active');
        const item = e.target.closest('.navbar-item:not(.is-active)');
        if (itemActive) itemActive.classList.remove('is-active');
        if (item) item.classList.add('is-active');
    };
    return (
        <ul index={props.index} className="navbar-menu">
            {navBarList[props.index].map((item, index) => {
                const itemLink = item.title.toLowerCase().replace(' ', '');
                let link = `/${item.link === undefined ? itemLink : item.link}`;
                let isActive = window.location.pathname === link ? true : false;
                if (window.location.pathname === '/' && item.default) {
                    isActive = true;
                }
                return (
                    <Link to={link} key={index}>
                        <NavbarItem
                            isActive={isActive}
                            onClick={(e) => handleClick(e)}
                            title={item.title}
                            icon={item.icon}
                        />
                    </Link>
                );
            })}
        </ul>
    );
}

export default NavbarList;
