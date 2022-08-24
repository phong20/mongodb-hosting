import className from 'classnames';
import { useNavigate } from 'react-router-dom';
import Item from './Item';
const cx = className;
function List({ list, href, className, gridDisplay = false, onDeleteClick }) {
    const navigate = useNavigate();
    return (
        <div className={cx('db-list', { 'flex-w flex-sb': gridDisplay }, className)}>
            {list.map((item, index) => {
                return (
                    <Item
                        onClick={(e) => {
                            if (!e.target.closest('.Header_header-right__0vFHG')) {
                                navigate(href, {
                                    state: { id: item.id, dir: item.dir, dbDir: item.dbDir, dbID: item.dbID },
                                });
                            }
                        }}
                        onDeleteClick={() => {
                            onDeleteClick(item.id);
                        }}
                        key={index}
                        gridDisplay={gridDisplay}
                        info={item.info}
                        Name={item.name}
                    />
                );
            })}
        </div>
    );
}

export default List;
