import className from "classnames/bind"
import styles from './SettingItem.module.scss'
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
const cx = className.bind(styles)
function SettingItem(props) {
    const Form = {
        div({children,className}){
            return <div className={className}>{children}</div>
        },
        a({children,className}){
            return <a className={className}>{children}</a>
        },
        span({children,className}){
            return <span className={className}>{children}</span>
        }
    }
    const Components = Form[props.type]
    return ( 
           <Components className={cx('setting-item')}>
                <Tippy content={<span style={{fontSize:'12px'}}>{props.content}</span>}>
                    <button className={cx('setting-item__btn','nav-btn')}>
                        <i className={cx('icon','setting-item__icon',props.icon)}></i>
                    </button>
                </Tippy>
           </Components>
    );
}

export default SettingItem;