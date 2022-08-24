import className from 'classnames/bind';
import styles from './Item.module.scss';
import CircleButton from '~/components/CircleButton';
const cx = className.bind(styles);
function Item({ Name, info, onClick, gridDisplay = false, onDeleteClick }) {
    return (
        <div className={cx('item')} onClick={onClick}>
            <div className="Header_header__sXlor">
                <div className="Header_header-left__MpTuJ">
                    <span>{Name}</span>
                </div>
                <div className="Header_header-right__0vFHG">
                    <CircleButton
                        onClick={onDeleteClick}
                        icon="fa-solid fa-trash"
                        fontSize={13}
                        style={{ color: 'black' }}
                    />
                </div>
            </div>
            <div className={cx('info', { 'flex-sb p-r-350 dis-flex': !gridDisplay }, { 'p-r-100': gridDisplay })}>
                {info.map((item, index) => {
                    return (
                        <div key={index} className={cx({ 'flex-col-l': !gridDisplay }, { 'flex-m': gridDisplay })}>
                            {item.title}
                            <span>{item.value}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default Item;
