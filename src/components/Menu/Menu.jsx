import S from './Menu.module.css'
import { NavLink, Outlet } from 'react-router-dom';

export function Menu(props) {
    return (
        <>
        <nav className={S.menu}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? `${S['menu__item']} ${S['menu__item-active']}` : S['menu__item']
          }>
          Главная
        </NavLink>
            <NavLink className={({isActive}) => isActive ? `${S["menu__item"]} ${S['menu__item-active']}`: S['menu__item']} to="/drift">Дрифт-такси</NavLink>
            <NavLink className={({isActive}) => isActive ? `${S["menu__item"]} ${S['menu__item-active']}`: S['menu__item']} to="/timeattack">Time Attack</NavLink>
            <NavLink className={({isActive}) => isActive ? `${S["menu__item"]} ${S['menu__item-active']}`: S['menu__item']} to="/forza">Forza Karting</NavLink>
        </nav>
        <Outlet/>
        </>
    );
   
}