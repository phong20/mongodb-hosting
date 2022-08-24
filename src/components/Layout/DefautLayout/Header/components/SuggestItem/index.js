import className from 'classnames/bind';
import styles from './SuggestItem.module.scss'
const cx = className.bind(styles)
function SuggestItem({title,onClick}) {
    return ( 
        <div onClick={onClick} className={cx('suggest-item')}>
            <i className={cx('icon','suggest-item__icon','fa-thin fa-database')}></i>  
            <div className="is-oneline">{title}</div>       
        </div>
    );
}

export default SuggestItem;