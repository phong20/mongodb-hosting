import styles from './ForgotPassword.module.scss';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Input from '~/components/Input';
import className from 'classnames/bind';
const cx = className.bind(styles);
function ForgotPassword() {
    let otp = useRef();
    const navigate = useNavigate();
    const [msg, setMsg] = useState('');
    const [msgOTP, setMsgOTP] = useState('');
    const [email, setEmail] = useState('');
    const [OTP, setOTP] = useState('');
    const [visible, setVisible] = useState(false);
    const handleSubmit = () => {
        if (email.length !== 0) {
            otp.current = Math.floor(Math.random() * 1000000 + 1);
            axios
                .get(
                    `https://emailjs.herokuapp.com/?to=${email}&subject=Your OTP code&text=Your OTP code is ${otp.current}`,
                )
                .then(function (response) {
                    console.log(response);
                })
                .catch(function (error) {
                    console.log(error);
                });
            setVisible(true);
        } else {
            setMsg('You must enter your email');
        }
    };
    const validOTPHandle = () => {
        if (parseInt(OTP) === otp.current) {
            navigate('/resetpassword', { state: { email: email } });
        } else {
            setMsgOTP('incorrect OTP');
        }
    };
    return (
        <div>
            <span className={cx('login100-form-title', 'p-b-25')}>Forgot Password</span>
            {visible ? (
                <div>
                    <p className={cx('text-center', 'p-b-20')}>We sent your OTP to {email}</p>
                    <Input
                        title="Enter your OTP"
                        type="text"
                        placeholder="Type your OTP"
                        dataSymbol="&#xf206;"
                        value={OTP}
                        onChange={(e) => setOTP(e.target.value)}
                    />
                    <p className={cx('msg', 'text-center', 'p-b-10')}>{msgOTP}</p>
                    <div className={cx('container-login100-form-btn', 'p-t-20')}>
                        <div className={cx('wrap-login100-form-btn')}>
                            <div className={cx('login100-form-bgbtn')}></div>
                            <button className={cx('login100-form-btn')} onClick={validOTPHandle}>
                                Continue
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <div>
                    <p className={cx('text-center', 'p-b-20')}>Enter your email address</p>
                    <Input
                        title="Enter your email"
                        type="text"
                        placeholder="Type your email"
                        dataSymbol="&#xf206;"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <p className={cx('msg', 'text-center', 'p-b-10')}>{msg}</p>
                    <div className={cx('container-login100-form-btn', 'p-t-20')}>
                        <div className={cx('wrap-login100-form-btn')}>
                            <div className={cx('login100-form-bgbtn')}></div>
                            <button className={cx('login100-form-btn')} onClick={handleSubmit}>
                                Continue
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ForgotPassword;
