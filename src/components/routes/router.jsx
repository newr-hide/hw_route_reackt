import { DriftPage } from '../DriftPage/DriftPage'
import { ForzaPage } from '../ForzaPage/ForzaPage'
import {HomePage} from '../HomePage/HomePage'
import { Menu } from '../Menu/Menu'
import { TimeAttackPage } from '../TimeAttackPage/TimeAttackPage'
import {createBrowserRouter} from 'react-router-dom'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Menu/>,
        children : [
            {
                path: '/',
                element: <HomePage/>
            },
            {
                path: '/drift',
                element: <DriftPage/>
            },
            {
                path: '/timeattack',
                element: <TimeAttackPage/>
            },
            {
                path: '/forza',
                element: <ForzaPage/>
            }
        ]


    }
])