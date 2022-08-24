import Home from '~/pages/Home';
import Login from '~/pages/Login';
import Profile from '~/pages/Profile';
import ForgotPassword from '~/pages/ForgotPassword';
import ResetPassword from '~/pages/ResetPassword';
import Signup from '~/pages/Signup';
import Document from '~/pages/Document';
import Collection from '~/pages/Collection';
import Connect from '~/pages/Connect';
import { FormLayout } from '~/components/Layout';
const publicRoutes = [
    { path: '/', component: Home },
    { path: '/connect', component: Connect },
    { path: '/performance', component: Home },
    { path: '/databases', component: Home },
    { path: '/myqueries', component: Home },
    { path: '/document', component: Document },
    { path: '/collection', component: Collection },
    { path: '/login', component: Login, layout: FormLayout },
    { path: '/signup', component: Signup, layout: FormLayout },
    { path: '/forgotpassword', component: ForgotPassword, layout: FormLayout },
    { path: '/resetpassword', component: ResetPassword, layout: FormLayout },
    { path: '/profile', component: Profile },
];
const privateRoutes = [];
export { publicRoutes, privateRoutes };
