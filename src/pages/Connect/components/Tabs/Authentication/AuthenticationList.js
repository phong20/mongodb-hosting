import { UsernamePassword, Kerberos, LDAP, AWSIAM } from './components';
const AuthenticationList = [
    {
        id: 0,
        title: 'none',
    },
    {
        id: 1,
        title: 'Username/Password',
        components: UsernamePassword,
    },
    {
        id: 2,
        title: 'X.509',
    },
    {
        id: 3,
        title: 'Kerberos',
        components: Kerberos,
    },
    {
        id: 4,
        title: 'LDAP',
        components: LDAP,
    },
    {
        id: 5,
        title: 'AWS IAM',
        components: AWSIAM,
    },
];
export default AuthenticationList;
