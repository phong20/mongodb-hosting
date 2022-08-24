import className from 'classnames/bind';
import styles from './Signup.module.scss';
import Input from '~/components/Input';
import axios from 'axios';
import { useState } from 'react';
const cx = className.bind(styles);
function Signup() {
    const [msg, setMsg] = useState('');
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [checked, setChecked] = useState(false);
    const handleSubmit = () => {
        if (!checked) {
            setMsg('You must check in checkbox');
        } else if (confirmPassword !== password) {
            setMsg('confirm password incorrect');
        } else {
            axios
                .post('http://localhost/mongodb-hosting/backend/api/', {
                    fullname: fullName,
                    email: email,
                    password: password,
                    type: 'signup',
                })
                .then(function (response) {
                    if (response.data.success) {
                        localStorage.setItem('userID', response.data.userID);
                        localStorage.setItem('rootDir', response.data.rootDir);
                        window.location.href = '/';
                        setMsg('');
                    } else setMsg(response.data.message);
                })
                .catch(function (error) {
                    console.log(error);
                });
        }
    };
    return (
        <div>
            <span className={cx('login100-form-title', 'p-b-49')}>Signup</span>
            <Input
                title="Full Name"
                type="text"
                placeholder="Type your Full Name"
                dataSymbol="&#xf206;"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
            />
            <Input
                title="Email"
                type="email"
                placeholder="Type your Email"
                dataSymbol="&#xf206;"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <Input
                title="Password"
                type="password"
                placeholder="Type your password"
                dataSymbol="&#xf190;"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <Input
                title="Confirm Password"
                type="password"
                placeholder="Confirm Password"
                dataSymbol="&#xf190;"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <p className={cx('msg', 'text-center', 'p-b-10')}>{msg}</p>
            <div className={cx('accept-terms', 'flex-m', 'p-l-100', 'p-b-30')}>
                <input type="checkbox" checked={checked} onChange={() => setChecked(!checked)} />
                <span className={cx('p-l-10')}>I accept</span>
                <a className={cx('p-l-5')} style={{ color: 'blue', textDecoration: 'none' }} href="/">
                    Terms of Use
                </a>
            </div>
            <div className={cx('container-login100-form-btn')} onClick={handleSubmit}>
                <div className={cx('wrap-login100-form-btn')}>
                    <div className={cx('login100-form-bgbtn')}></div>
                    <button className={cx('login100-form-btn')}>Sign Up</button>
                </div>
            </div>
        </div>
    );
}

export default Signup;
