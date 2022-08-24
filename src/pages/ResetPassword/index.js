import axios from 'axios';
import classNames from 'classnames/bind';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import styles from './ResetPassword.module.scss';
import Input from '~/components/Input';
const cx = classNames.bind(styles);
function ResetPassword() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const { state } = useLocation();
    const { email } = state;
    const [msg, setMsg] = useState('');
    const handleClick = () => {
        if (confirmPassword === password) {
            axios
                .post('http://localhost/mongodb-hosting/backend/api/', {
                    email: email,
                    password: password,
                    type: 'resetpsd',
                })
                .then(function (response) {
                    if (response.data.success) {
                        localStorage.setItem('userID', response.data.userID);
                        localStorage.setItem('rootDir', response.data.rootDir);
                        navigate('/');
                        setMsg(response.data.msg);
                    }
                })
                .catch(function (error) {
                    console.log(error);
                });
        } else {
            setMsg('confirm password invalid');
        }
    };
    return (
        <div>
            <span className={cx('login100-form-title', 'p-b-25')}>Reset Password</span>
            <div>
                <p className={cx('text-center', 'p-b-20')}>Enter your new password</p>
                <Input
                    title="Enter your new passwod"
                    type="text"
                    placeholder="Type your new password"
                    dataSymbol="&#xf206;"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <Input
                    title="Confirm your new password"
                    type="text"
                    placeholder="Confirm your new password"
                    dataSymbol="&#xf206;"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <p className={cx('msg', 'text-center', 'p-b-10')}>{msg}</p>
                <div className={cx('container-login100-form-btn', 'p-t-20')}>
                    <div className={cx('wrap-login100-form-btn')}>
                        <div className={cx('login100-form-bgbtn')}></div>
                        <button className={cx('login100-form-btn')} onClick={handleClick}>
                            Continue
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ResetPassword;
