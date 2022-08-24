import { faFacebook, faGoogle, faTwitter } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styles from './Login.module.scss';
import Input from '~/components/Input';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import className from 'classnames/bind';
import axios from 'axios';
const cx = className.bind(styles);
// http://animevietsub.tv/phim/grancrest-senki-r1-a2885/tap-01-47267.html
function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [msg, setMsg] = useState('');
    const handleSubmit = () => {
        axios
            .post('http://localhost/mongodb-hosting/backend/api/', {
                email: email,
                password: password,
                type: 'login',
            })
            .then(function (response) {
                if (response.data.success) {
                    localStorage.setItem('userID', response.data.userID);
                    localStorage.setItem('rootDir', response.data.rootDir);
                    navigate('/');
                    setMsg('');
                } else setMsg(response.data.message);
            })
            .catch(function (error) {
                console.log(error);
            });
        setPassword('');
    };
    return (
        <div>
            <span className={cx('login100-form-title', 'p-b-49')}>Login</span>
            <Input
                title="Email"
                type="email"
                placeholder="Type your email"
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
            <div className={cx('text-right', 'p-t-8', 'p-b-31')}>
                <p className={cx('msg', 'text-center')}>{msg}</p>
                <Link to="/forgotpassword">Forgot password?</Link>
            </div>
            <div className={cx('container-login100-form-btn')} onClick={handleSubmit}>
                <div className={cx('wrap-login100-form-btn')}>
                    <div className={cx('login100-form-bgbtn')}></div>
                    <button className={cx('login100-form-btn')}>Login</button>
                </div>
            </div>

            <div className={cx('txt1', 'text-center', 'p-t-54', 'p-b-20')}>
                <span>Or Sign Up Using</span>
            </div>

            <div className={cx('flex-c-m')}>
                <a href="/" className={cx('login100-social-item', 'bg1')}>
                    <FontAwesomeIcon icon={faFacebook} />
                </a>

                <a href="/" className={cx('login100-social-item', 'bg2')}>
                    <FontAwesomeIcon icon={faTwitter} />
                </a>

                <a href="/" className={cx('login100-social-item', 'bg3')}>
                    <FontAwesomeIcon icon={faGoogle} />
                </a>
            </div>

            <div className={cx('flex-col-c', 'p-t-155')}>
                <span className={cx('txt1 p-b-17')}>Or Sign Up Using</span>
                <Link to="/signup" className={cx('txt2')}>
                    Sign Up
                </Link>
            </div>
        </div>
    );
}

export default Login;
