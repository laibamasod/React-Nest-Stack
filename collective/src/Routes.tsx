import { RouteObject } from 'react-router-dom';
import Registration from './components/Registration/Registration';
import IndividualAccount from './components/Registration/IndividualAccount';
import Login from './components/Login/Login';
import Settings from './components/Settings/Settings';
import Articles from './components/Dashboard/Article/Articles';
import Chats from './components/Dashboard/Chat/Chats';
import Jobs from './components/Dashboard/Jobs/Jobs';
import Events from './components/Dashboard/Events/Events';
import Feed from './components/Dashboard/Feed/Feed';
import People from './components/Dashboard/People/People';
import Missing from './components/Reusable/Missing';
import RequireAuth from './components/Reusable/RequireAuth';
import PersistLogin from './components/Reusable/PersistLogin';
export const routes: RouteObject[] = [
  { path: '/', element: <Registration /> },
  { path: '/register', element: <IndividualAccount /> },
  { path: '/login', element: <Login /> },
  {
    element: <PersistLogin />, // This will wrap the routes below
    children: [
      {
        element: <RequireAuth />,
        children: [
          { path: '/feed', element: <Feed /> },
          { path: '/articles', element: <Articles /> },
          { path: '/chats', element: <Chats /> },
          { path: '/jobs', element: <Jobs /> },
          { path: '/events', element: <Events /> },
          { path: '/people', element: <People /> },
          { path: '/settings', element: <Settings /> },
        ],
      },
    ],
  },
  { path: '*', element: <Missing /> },
];
